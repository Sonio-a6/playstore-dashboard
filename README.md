# Interactive Google Play Store Analytics Dashboard

This project was completed during my internship at **Elevance Skill**. It is a web-based dashboard developed to analyze Google Play Store application data using interactive charts and filters. The dashboard helps users explore app information such as ratings, installs, reviews, categories, and revenue in an easy-to-understand visual format.

## Project Description

The objective of this project was to build an interactive dashboard that displays insights from Google Play Store data. Different types of charts were used to present the information, and each visualization follows the conditions provided during the internship tasks. Time-based visibility and multilingual category names were also included wherever required.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Plotly.js
- Python
- PowerShell

## Dataset

The project uses the following datasets:

- `googleplaystore.csv`
- `googleplaystore_user_reviews.csv`

These datasets include information such as:

- App Name
- Category
- Rating
- Reviews
- Installs
- Size
- Price
- Android Version
- Content Rating
- Last Updated
- User Sentiment
- Sentiment Subjectivity

## Project Files

```
index.html
styles.css
main.js

data.js
map_data.js
timeline_data.js
stacked_data.js
comparison_data.js

generate_data.py
server.py

generate_data.ps1
generate_map_data.ps1
generate_timeline_data.ps1
generate_stacked_data.ps1
generate_comparison_data.ps1
server.ps1

googleplaystore.csv
googleplaystore_user_reviews.csv
```

## Dashboard Features

The dashboard includes the following visualizations:

- Bubble Chart
- Choropleth Map
- Time Series Line Chart
- Stacked Area Chart
- Grouped Bar Chart
- Dual-Axis Chart

Each chart is interactive and includes the required filters, category conditions, and time-based display rules as specified in the internship tasks.

## Running the Project

1. Clone the repository.

```bash
git clone https://github.com/your-username/your-repository.git
```

2. Open the project folder.

3. Start the local server using either:

```bash
python server.py
```

or

```powershell
.\server.ps1
```

4. Open the URL shown in the terminal to access the dashboard.

## What I Learned

Working on this project helped me improve my understanding of:

- Interactive dashboard development
- Data visualization using Plotly.js
- JavaScript programming
- Data preprocessing using Python
- PowerShell scripting
- Working with large datasets
- Git and GitHub

## Future Improvements

Some possible improvements for this project include:

- Connecting to live Google Play Store data
- Adding more interactive filters
- Exporting charts as PDF or image files
- Improving the dashboard design
- Deploying the project online

## Internship

This project was completed as part of the **Elevance Skill Internship Program**.

## Author

**Atanu Paul**
