# Quick Start Guide

## Getting Started in 3 Simple Steps

### Step 1: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 2: Start the Backend
```bash
python app.py
```
The backend will run on `http://localhost:5000`

### Step 3: Open the Dashboard
Simply open `index.html` in your web browser, or use:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`

---

## For Windows Users (Easiest Method)

Double-click `start.bat` - it will:
- Install all dependencies
- Start the backend server
- Open the dashboard in your browser

---

## What You'll See

✅ **4 Key Metrics Cards**
- Total Revenue
- Forecasted Sales
- Active Customers
- Conversion Rate

✅ **3 Interactive Charts**
- AI Sales Forecast (Line Chart)
- Sales by Category (Pie Chart)
- Regional Sales (Bar Chart)

✅ **AI Insights Panel**
- Trend predictions
- Opportunities
- Alerts and recommendations

✅ **Activity Feed**
- Recent sales activities
- Real-time updates

---

## Troubleshooting

**Can't connect to backend?**
- Make sure Flask is installed: `pip install flask flask-cors`
- Check if port 5000 is already in use
- Verify the backend is running (look for "🚀 Starting" message)

**Charts not showing?**
- Check internet connection (Chart.js loads from CDN)
- Open browser console (F12) to see any errors
- Make sure `script.js` is loaded correctly

**Need help?**
- See README.md for detailed documentation
- Check the browser console for any error messages

---

Enjoy your AI Sales Forecasting Dashboard! 🎉
