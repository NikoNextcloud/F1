#!/usr/bin/env python3
"""Refresh the current F2 standings using the year-specific FIA tables."""
import json
import re
import sys
import unicodedata
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import Request, urlopen

from lxml import html

BASE = "https://www.fiaformula2.com/en/standings"


def normalized(name):
    value = unicodedata.normalize("NFKD", name).lower().replace("ø", "o")
    return re.sub(r"[^a-z0-9]+", " ", "".join(c for c in value if not unicodedata.combining(c))).strip()


def short_name(name):
    first, _, surname = name.partition(" ")
    return normalized(f"{first[0]} {surname}")


def read_table(season, kind, roster):
    url = f"{BASE}/{season}/{kind}"
    request = Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urlopen(request, timeout=30) as response:
        if response.url.rstrip("/") != url:
            raise RuntimeError(f"Unexpected standings URL: {response.url}")
        document = html.fromstring(response.read())

    singular = kind.removesuffix("s")
    tables = [
        table for table in document.xpath("//table")
        if singular in [normalized(th.text_content()) for th in table.xpath("./thead/tr/th")]
        and "points" in [normalized(th.text_content()) for th in table.xpath("./thead/tr/th")]
    ]
    if len(tables) != 1:
        raise RuntimeError(f"Expected one FIA {kind} standings table")
    rows = []
    for row in tables[0].xpath("./tbody/tr[th[2]]"):
        before, name_cell = row.xpath("./th[1]/span")
        name = " ".join(name_cell.text_content().split())
        points = row.xpath("./th[last()]")[0].text_content().strip()
        match = roster.get(normalized(name), {})
        if kind == "drivers":
            rows.append({
                "pos": int(before.text_content()),
                "name": match.get("name", name),
                "teamId": match.get("teamId"),
                "team": match.get("team"),
                "points": float(points.replace(",", ".")),
            })
        else:
            rows.append({
                "pos": int(before.text_content()),
                "name": match.get("name", name),
                "teamId": match.get("teamId", normalized(name).replace(" ", "_")),
                "points": float(points.replace(",", ".")),
            })
    if rows and (len({row["pos"] for row in rows}) != len(rows) or min(row["pos"] for row in rows) != 1):
        raise RuntimeError(f"Unexpected FIA ranking for {kind}")
    return rows


def read_js(path, variable):
    prefix = f"const {variable} = "
    content = path.read_text(encoding="utf-8").strip()
    if not content.startswith(prefix) or not content.endswith(";"):
        raise ValueError(f"{path} does not contain {variable}")
    return json.loads(content[len(prefix):-1])


def main():
    season, filename, roster_filename = sys.argv[1:]
    if season != "2027":
        raise ValueError("This workflow is configured for the 2027 standings")
    path = Path(filename)
    variable = f"F2_STANDINGS_{season}"
    previous = read_js(path, variable)
    grid = read_js(Path(roster_filename), f"SEASON_{season}")["f2Teams"]
    teams = {normalized(team["name"]): team for team in grid}
    teams["dams"] = teams["dams lucas oil"]
    drivers = {
        label: {"name": driver["name"], "teamId": team["teamId"], "team": team["name"]}
        for team in grid for driver in team["drivers"]
        for label in (short_name(driver["name"]), normalized(driver["name"]))
    }
    ranking = {
        "drivers": read_table(season, "drivers", drivers),
        "teams": read_table(season, "teams", teams),
    }
    if not ranking["drivers"] or not ranking["teams"]:
        if previous["drivers"] or previous["teams"]:
            raise RuntimeError("FIA returned incomplete standings; preserving the last snapshot")
        print(f"FIA has not published complete {season} standings yet.")
        return
    if all(ranking[key] == previous[key] for key in ranking):
        return
    ranking["lastUpdated"] = datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC")
    temporary = path.with_suffix(".tmp")
    temporary.write_text(f"const {variable} = " + json.dumps(ranking, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    temporary.replace(path)


if __name__ == "__main__":
    main()
