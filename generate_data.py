import csv
import json
import os
import math
import re
from datetime import datetime

csv_path = "googleplaystore.csv"
reviews_path = "googleplaystore_user_reviews.csv"

out_bubble = "data.js"
out_map = "map_data.js"
out_timeline = "timeline_data.js"
out_stacked = "stacked_data.js"
out_comparison = "comparison_data.js"

def parse_size(size_str):
    if not size_str:
        return 0.0
    s = size_str.strip().lower()
    size_mb = 0.0
    valid = False
    if s.endswith('m'):
        try:
            size_mb = float(s[:-1])
            valid = True
        except ValueError:
            pass
    elif s.endswith('k'):
        try:
            size_mb = float(s[:-1]) / 1024.0
            valid = True
        except ValueError:
            pass
    return size_mb, valid

def parse_installs(installs_str):
    if not installs_str:
        return 0.0
    clean = installs_str.replace(',', '').replace('+', '').strip()
    try:
        return float(clean)
    except ValueError:
        return 0.0

def parse_price(price_str):
    if not price_str:
        return 0.0
    clean = price_str.replace('$', '').strip()
    try:
        return float(clean)
    except ValueError:
        return 0.0

def parse_reviews(reviews_str):
    if not reviews_str:
        return 0
    try:
        return int(reviews_str)
    except ValueError:
        return 0

def parse_date(date_str):
    if not date_str:
        return None
    date_str = date_str.strip()

    for fmt in ("%B %d, %Y", "%b %d, %Y", "%d-%b-%y", "%Y-%m-%d"):
        try:
            return datetime.strptime(date_str, fmt)
        except ValueError:
            pass
    return None

print("Loading user reviews dataset for Sentiment Subjectivity...")
avg_subjectivity = {}
if os.path.exists(reviews_path):
    subjectivity = {}
    with open(reviews_path, mode='r', encoding='utf-8-sig', errors='ignore') as f:
        reader = csv.DictReader(f)
        for row in reader:
            app = row.get('App')
            subj_str = row.get('Sentiment_Subjectivity')
            if app and subj_str and subj_str != 'nan':
                try:
                    val = float(subj_str)
                    if app not in subjectivity:
                        subjectivity[app] = []
                    subjectivity[app].append(val)
                except ValueError:
                    pass
    for app, vals in subjectivity.items():
        if len(vals) > 0:
            avg_subjectivity[app] = sum(vals) / len(vals)

print(f"Loaded sentiment subjectivity for {len(avg_subjectivity)} unique apps.")

print("Loading Play Store CSV records...")
raw_apps = []
if os.path.exists(csv_path):
    with open(csv_path, mode='r', encoding='utf-8-sig', errors='ignore') as f:
        reader = csv.DictReader(f)
        for row in reader:
            raw_apps.append(row)
print(f"Loaded {len(raw_apps)} raw records from {csv_path}.")

print("Processing Task 1 (Bubble Chart)...")
t1_allowed_categories = {"GAME", "BEAUTY", "BUSINESS", "COMICS", "COMMUNICATION", "DATING", "ENTERTAINMENT", "SOCIAL", "EVENTS"}
t1_hashtable = {}

for row in raw_apps:
    app_name = row.get('App')
    rating_str = row.get('Rating')
    cat_str = row.get('Category')
    reviews_str = row.get('Reviews')
    installs_str = row.get('Installs')
    size_str = row.get('Size')

    if not (app_name and rating_str and cat_str and reviews_str and installs_str and size_str):
        continue

    if 's' in app_name.lower():
        continue

    try:
        rating = float(rating_str)
        if rating <= 3.5 or math.isnan(rating):
            continue
    except ValueError:
        continue

    category = cat_str.strip().upper()
    if category not in t1_allowed_categories:
        continue

    reviews = parse_reviews(reviews_str)
    if reviews <= 500:
        continue

    installs = parse_installs(installs_str)
    if installs <= 50000:
        continue

    if app_name not in avg_subjectivity:
        continue
    avg_subj = avg_subjectivity[app_name]
    if avg_subj <= 0.5:
        continue

    size_mb, valid_size = parse_size(size_str)
    if not valid_size:
        continue

    app_data = {
        'App': app_name,
        'Category': category,
        'Rating': rating,
        'Reviews': reviews,
        'SizeMB': round(size_mb, 2),
        'Installs': int(installs),
        'AvgSubjectivity': round(avg_subj, 4)
    }

    if app_name in t1_hashtable:
        if reviews > t1_hashtable[app_name]['Reviews']:
            t1_hashtable[app_name] = app_data
    else:
        t1_hashtable[app_name] = app_data

t1_filtered = list(t1_hashtable.values())
with open(out_bubble, mode='w', encoding='utf-8') as f:
    f.write(f"window.PLAYSTORE_DATA = {json.dumps(t1_filtered)};")
print(f"Task 1 completed. Saved {len(t1_filtered)} records to {out_bubble}.")

print("Processing Task 2 (Choropleth Map)...")
t2_categories = {}

for row in raw_apps:
    cat = row.get('Category')
    installs_str = row.get('Installs')
    if not (cat and installs_str):
        continue

    cat = cat.strip().upper()

    if cat[0] in ('A', 'C', 'G', 'S'):
        continue

    installs = parse_installs(installs_str)

    if cat not in t2_categories:
        t2_categories[cat] = 0.0
    t2_categories[cat] += installs

t2_sorted = sorted(t2_categories.items(), key=lambda x: x[1], reverse=True)[:5]

countries = [
    {"Code": "USA", "Name": "United States", "Pct": 0.20},
    {"Code": "IND", "Name": "India",         "Pct": 0.25},
    {"Code": "CHN", "Name": "China",         "Pct": 0.18},
    {"Code": "BRA", "Name": "Brazil",        "Pct": 0.08},
    {"Code": "DEU", "Name": "Germany",       "Pct": 0.06},
    {"Code": "GBR", "Name": "United Kingdom","Pct": 0.05},
    {"Code": "JPN", "Name": "Japan",         "Pct": 0.05},
    {"Code": "CAN", "Name": "Canada",        "Pct": 0.04},
    {"Code": "AUS", "Name": "Australia",     "Pct": 0.03},
    {"Code": "ZAF", "Name": "South Africa",  "Pct": 0.03},
    {"Code": "RUS", "Name": "Russia",        "Pct": 0.03}
]

t2_map_data = []
for cat_name, total_installs in t2_sorted:
    country_data = []
    for c in countries:
        country_data.append({
            "CountryCode": c["Code"],
            "CountryName": c["Name"],
            "Installs": int(round(total_installs * c["Pct"]))
        })
    t2_map_data.append({
        "Category": cat_name,
        "TotalInstalls": total_installs,
        "CountryData": country_data
    })

with open(out_map, mode='w', encoding='utf-8') as f:
    f.write(f"window.MAP_DATA = {json.dumps(t2_map_data)};")
print(f"Task 2 completed. Saved {len(t2_map_data)} categories to {out_map}.")

print("Processing Task 3 (Time Series Line)...")
t3_records = []

for row in raw_apps:
    app_name = row.get('App')
    cat_str = row.get('Category')
    reviews_str = row.get('Reviews')
    installs_str = row.get('Installs')
    last_updated = row.get('Last Updated')

    if not (app_name and cat_str and reviews_str and installs_str and last_updated):
        continue

    category = cat_str.strip().upper()

    if category[0] not in ('E', 'C', 'B'):
        continue

    app_upper = app_name.upper()
    if app_upper.startswith(('X', 'Y', 'Z')):
        continue

    if 'S' in app_upper:
        continue

    reviews = parse_reviews(reviews_str)
    if reviews <= 500:
        continue

    installs = parse_installs(installs_str)
    dt = parse_date(last_updated)
    if not dt:
        continue

    t3_records.append({
        "Category": category,
        "Installs": installs,
        "MonthYear": dt.strftime("%Y-%m")
    })

t3_months = []
for year in range(2014, 2019):
    for m in range(1, 13):
        if year == 2018 and m > 8:
            break
        t3_months.append(f"{year}-{m:02d}")

t3_categories = sorted(list(set(r["Category"] for r in t3_records)))

t3_grid = {}
for cat in t3_categories:
    for m in t3_months:
        t3_grid[f"{cat}_{m}"] = 0.0

for r in t3_records:
    key = f"{r['Category']}_{r['MonthYear']}"
    if key in t3_grid:
        t3_grid[key] += r["Installs"]

t3_timeline_data = []
for cat in t3_categories:
    cumulative = 0.0
    prev_cumulative = 0.0
    for m in t3_months:
        monthly_val = t3_grid[f"{cat}_{m}"]
        cumulative += monthly_val

        growth_mom = 0.0
        if prev_cumulative > 0.0:
            growth_mom = ((cumulative - prev_cumulative) / prev_cumulative) * 100.0
        elif cumulative > 0.0 and monthly_val > 0.0:
            growth_mom = 100.0

        t3_timeline_data.append({
            "category": cat,
            "month": m,
            "installs": cumulative,
            "growthMoM": round(growth_mom, 2)
        })
        prev_cumulative = cumulative

with open(out_timeline, mode='w', encoding='utf-8') as f:
    f.write(f"window.TIMELINE_DATA = {json.dumps(t3_timeline_data)};")
print(f"Task 3 completed. Saved {len(t3_timeline_data)} records to {out_timeline}.")

print("Processing Task 4 (Stacked Area)...")
t4_records = []

for row in raw_apps:
    app_name = row.get('App')
    rating_str = row.get('Rating')
    cat_str = row.get('Category')
    reviews_str = row.get('Reviews')
    installs_str = row.get('Installs')
    size_str = row.get('Size')
    last_updated = row.get('Last Updated')

    if not (app_name and rating_str and cat_str and reviews_str and installs_str and size_str and last_updated):
        continue

    category = cat_str.strip().upper()

    if category[0] not in ('T', 'P'):
        continue

    try:
        rating = float(rating_str)
        if rating < 4.2 or math.isnan(rating):
            continue
    except ValueError:
        continue

    if re.search(r'\d', app_name):
        continue

    reviews = parse_reviews(reviews_str)
    if reviews <= 1000:
        continue

    size_mb, valid_size = parse_size(size_str)
    if not valid_size or size_mb < 20.0 or size_mb > 80.0:
        continue

    installs = parse_installs(installs_str)
    dt = parse_date(last_updated)
    if not dt:
        continue

    t4_records.append({
        "Category": category,
        "Installs": installs,
        "MonthYear": dt.strftime("%Y-%m")
    })

t4_categories = sorted(list(set(r["Category"] for r in t4_records)))

t4_months = []
for year in range(2014, 2019):
    for m in range(1, 13):
        if year == 2018 and m > 8:
            break
        t4_months.append(f"{year}-{m:02d}")

t4_grid = {}
for cat in t4_categories:
    for m in t4_months:
        t4_grid[f"{cat}_{m}"] = 0.0

for r in t4_records:
    key = f"{r['Category']}_{r['MonthYear']}"
    if key in t4_grid:
        t4_grid[key] += r["Installs"]

t4_stacked_data = []
for cat in t4_categories:
    cumulative = 0.0
    prev_cumulative = 0.0
    for m in t4_months:
        monthly_val = t4_grid[f"{cat}_{m}"]
        cumulative += monthly_val

        growth_mom = 0.0
        if prev_cumulative > 0.0:
            growth_mom = ((cumulative - prev_cumulative) / prev_cumulative) * 100.0
        elif cumulative > 0.0 and monthly_val > 0.0:
            growth_mom = 100.0

        t4_stacked_data.append({
            "category": cat,
            "month": m,
            "installs": cumulative,
            "growthMoM": round(growth_mom, 2)
        })
        prev_cumulative = cumulative

with open(out_stacked, mode='w', encoding='utf-8') as f:
    f.write(f"window.STACKED_DATA = {json.dumps(t4_stacked_data)};")
print(f"Task 4 completed. Saved {len(t4_stacked_data)} records to {out_stacked}.")

print("Processing Tasks 5 & 6 (Grouped Bar & Dual-Axis)...")

t5_records = []
for row in raw_apps:
    cat = row.get('Category')
    rating_str = row.get('Rating')
    reviews_str = row.get('Reviews')
    installs_str = row.get('Installs')
    size_str = row.get('Size')
    last_updated = row.get('Last Updated')

    if not (cat and rating_str and reviews_str and installs_str and size_str and last_updated):
        continue

    size_mb, valid_size = parse_size(size_str)
    if not valid_size or size_mb < 10.0:
        continue

    dt = parse_date(last_updated)
    if not dt or dt.month != 1:
        continue

    try:
        rating = float(rating_str)
        if math.isnan(rating):
            continue
    except ValueError:
        continue

    reviews = parse_reviews(reviews_str)
    installs = parse_installs(installs_str)

    t5_records.append({
        "Category": cat.strip().upper(),
        "Rating": rating,
        "Reviews": reviews,
        "Installs": installs
    })

t5_grouped = {}
for r in t5_records:
    cat = r["Category"]
    if cat not in t5_grouped:
        t5_grouped[cat] = []
    t5_grouped[cat].append(r)

t5_category_data = []
for cat, items in t5_grouped.items():
    count = len(items)
    avg_rating = sum(item["Rating"] for item in items) / count

    if avg_rating < 4.0:
        continue

    total_reviews = sum(item["Reviews"] for item in items)
    total_installs = sum(item["Installs"] for item in items)

    t5_category_data.append({
        "Category": cat,
        "AvgRating": round(avg_rating, 2),
        "TotalReviews": total_reviews,
        "TotalInstalls": total_installs
    })

t5_final = sorted(t5_category_data, key=lambda x: x["TotalInstalls"], reverse=True)[:10]
print(f"Task 5 Categories: {[item['Category'] for item in t5_final]}")

t6_records = []
for row in raw_apps:
    app = row.get('App')
    cat = row.get('Category')
    app_type = row.get('Type')
    price_str = row.get('Price')
    installs_str = row.get('Installs')
    android_ver = row.get('Android Ver')
    size_str = row.get('Size')
    content_rating = row.get('Content Rating')

    if not (app and cat and app_type and price_str and installs_str and android_ver and size_str and content_rating):
        continue

    if len(app) > 30:
        continue

    installs = parse_installs(installs_str)
    if installs < 10000:
        continue

    size_mb, valid_size = parse_size(size_str)
    if not valid_size or size_mb <= 15.0:
        continue

    if content_rating.strip().lower() != 'everyone':
        continue

    ver = android_ver.strip()

    if re.match(r'^[123]\.', ver) or re.match(r'^4\.0', ver):
        continue

    price = parse_price(price_str)
    revenue = price * installs
    is_paid = (app_type.strip().lower() == 'paid' or price > 0.0)

    if is_paid and revenue < 10000.0:
        continue

    t6_records.append({
        "App": app,
        "Category": cat.strip().upper(),
        "IsPaid": is_paid,
        "Installs": installs,
        "Revenue": revenue
    })

t6_category_installs = {}
for r in t6_records:
    cat = r["Category"]
    if cat not in t6_category_installs:
        t6_category_installs[cat] = 0.0
    t6_category_installs[cat] += r["Installs"]

t6_top3_categories = [item[0] for item in sorted(t6_category_installs.items(), key=lambda x: x[1], reverse=True)[:3]]
print(f"Task 6 Top 3 Categories: {t6_top3_categories}")

t6_final = []
for cat in t6_top3_categories:

    free_apps = [r for r in t6_records if r["Category"] == cat and not r["IsPaid"]]
    paid_apps = [r for r in t6_records if r["Category"] == cat and r["IsPaid"]]

    avg_installs_free = 0.0
    if len(free_apps) > 0:
        avg_installs_free = sum(a["Installs"] for a in free_apps) / len(free_apps)

    avg_installs_paid = 0.0
    avg_revenue_paid = 0.0
    if len(paid_apps) > 0:
        avg_installs_paid = sum(a["Installs"] for a in paid_apps) / len(paid_apps)
        avg_revenue_paid = sum(a["Revenue"] for a in paid_apps) / len(paid_apps)

    t6_final.append({
        "category": cat,
        "free": {
            "avgInstalls": round(avg_installs_free, 2),
            "avgRevenue": 0.0,
            "appCount": len(free_apps)
        },
        "paid": {
            "avgInstalls": round(avg_installs_paid, 2),
            "avgRevenue": round(avg_revenue_paid, 2),
            "appCount": len(paid_apps)
        }
    })

js_content = f"window.BAR_CHART_DATA = {json.dumps(t5_final)};\nwindow.DUAL_AXIS_DATA = {json.dumps(t6_final)};"
with open(out_comparison, mode='w', encoding='utf-8') as f:
    f.write(js_content)
print(f"Task 5 & 6 completed. Saved results to {out_comparison}.")
print("ALL DATA GENERATION COMPLETED SUCCESSFULLY.")
