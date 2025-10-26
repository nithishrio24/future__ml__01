# AI-Powered Sales Forecasting Dashboard

A modern, interactive sales forecasting dashboard with AI-powered predictions, beautiful UI/UX, and comprehensive data visualizations.

## Features

- 📊 **Interactive Charts**: Line charts for forecasting, pie charts for sales distribution, and bar charts for regional data
- 🤖 **AI-Powered Forecasting**: Machine learning-based sales predictions with confidence intervals
- 📈 **Real-time Metrics**: Key performance indicators (KPIs) with trend analysis
- 🎨 **Modern UI/UX**: Beautiful gradient design with smooth animations
- 🔄 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 📉 **Multiple Visualizations**: Pie charts, line charts, and bar charts for comprehensive data analysis

## Tech Stack

### Frontend
- HTML5
- CSS3 (with modern features like Grid, Flexbox, Custom Properties)
- Vanilla JavaScript
- Chart.js for data visualization

### Backend
- Python 3.x
- Flask (lightweight web framework)
- Flask-CORS for cross-origin support

## Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Setup Steps

1. **Clone or download the project**

2. **Install Python dependencies**
   ```bash
   pip install -r requirements.txt
   ```

3. **Start the backend server**
   ```bash
   python app.py
   ```
   The API will be running at `http://localhost:5000`

4. **Open the dashboard**
   - Simply open `index.html` in your web browser
   - Or use a local server like Python's built-in server:
     ```bash
     python -m http.server 8080
     ```
   - Access at `http://localhost:8080`

## Project Structure

```
dashboard/
├── index.html          # Main HTML file
├── styles.css          # Styling and layout
├── script.js           # Frontend logic and charts
├── app.py              # Flask backend API
├── requirements.txt    # Python dependencies
└── README.md          # This file
```

## API Endpoints

- `GET /` - API status
- `GET /api/dashboard-data` - Get comprehensive dashboard data (forecasts, metrics, charts)
- `GET /api/forecast?days=30` - Get sales forecast for specified days
- `GET /api/insights` - Get AI-generated insights and recommendations
- `GET /api/activity` - Get recent sales activity
- `GET /api/health` - Health check endpoint

## Usage

### Viewing the Dashboard

1. Make sure the backend is running on `http://localhost:5000`
2. Open `index.html` in your browser
3. The dashboard will automatically load with:
   - Current sales metrics
   - AI-powered forecasts
   - Category breakdown (pie chart)
   - Regional sales analysis
   - Recent activity feed

### Customizing Forecast Period

Use the dropdown in the "AI Sales Forecast" section to select different time periods:
- Last 7 Days
- Last 30 Days
- Last 90 Days
- Last Year

## Features Explained

### 1. Sales Forecasting
The AI engine uses multiple factors to predict future sales:
- Historical data patterns
- Seasonal adjustments
- Day-of-week effects
- Trend analysis
- Confidence intervals

### 2. Visualizations
- **Line Chart**: Shows actual sales vs AI forecasted sales
- **Pie Chart**: Distribution of sales across product categories
- **Bar Chart**: Regional sales performance

### 3. Key Metrics
- Total Revenue
- Forecasted Sales
- Active Customers
- Conversion Rate

### 4. AI Insights
Automatically generated insights including:
- Trend predictions
- Opportunities
- Inventory alerts
- Regional recommendations

## Customization

### Changing Colors
Edit `styles.css` and modify the CSS variables:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    /* ... */
}
```

### Adding New Charts
1. Add the canvas element in `index.html`
2. Create a new chart instance in `script.js`
3. Style it in `styles.css`

## Troubleshooting

### Backend not connecting
- Make sure Python dependencies are installed: `pip install -r requirements.txt`
- Verify Flask is running on port 5000
- Check browser console for CORS errors

### Charts not displaying
- Ensure Chart.js is loaded (included via CDN in index.html)
- Check browser console for JavaScript errors

## Future Enhancements

- [ ] Real machine learning models (TensorFlow/PyTorch)
- [ ] Database integration (PostgreSQL/MySQL)
- [ ] User authentication and multi-tenancy
- [ ] Export reports as PDF/Excel
- [ ] Email notifications for alerts
- [ ] Mobile app version

## License

This project is open source and available for free use and modification.

## Support

For issues or questions, please create an issue in the project repository.

---

**Built with ❤️ using AI and modern web technologies**
