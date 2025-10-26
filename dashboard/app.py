from flask import Flask, jsonify, request
from flask_cors import CORS
from datetime import datetime, timedelta
import random
import math

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes

# AI Sales Forecasting Engine
class SalesForecaster:
    def __init__(self):
        self.base_sales = 5000
        self.seasonal_factor = 1.0
        
    def calculate_forecast(self, historical_data, days_ahead=30):
        """Generate AI-powered sales forecast"""
        forecasts = []
        
        for i in range(days_ahead):
            date = datetime.now() + timedelta(days=i)
            day_of_week = date.weekday()
            day_of_month = date.day
            
            # Simulate AI predictions with multiple factors
            base_value = self.base_sales
            
            # Seasonal adjustment
            month = date.month
            seasonal_multiplier = 1.0 + 0.1 * math.sin(2 * math.pi * month / 12)
            
            # Day of week effect (weekends have higher sales)
            day_effect = 1.2 if day_of_week in [5, 6] else 1.0
            
            # Trend factor (slight upward trend)
            trend = 1 + (i * 0.002)
            
            # Random noise (realistic variation)
            noise = 1 + random.uniform(-0.15, 0.15)
            
            forecast_value = base_value * seasonal_multiplier * day_effect * trend * noise
            
            forecasts.append({
                'date': date.strftime('%Y-%m-%d'),
                'forecast': round(forecast_value, 2),
                'confidence': random.uniform(0.75, 0.95)
            })
        
        return forecasts
    
    def generate_historical_data(self, days=30):
        """Generate historical sales data"""
        historical = []
        today = datetime.now()
        
        for i in range(days - 1, -1, -1):
            date = today - timedelta(days=i)
            day_of_week = date.weekday()
            
            base_value = self.base_sales
            seasonal_multiplier = 1.0 + 0.1 * math.sin(2 * math.pi * date.month / 12)
            day_effect = 1.2 if day_of_week in [5, 6] else 1.0
            noise = 1 + random.uniform(-0.2, 0.2)
            
            sales_value = base_value * seasonal_multiplier * day_effect * noise
            
            historical.append({
                'date': date.strftime('%Y-%m-%d'),
                'actual': round(sales_value, 2),
                'forecast': None
            })
        
        return historical
    
    def calculate_metrics(self):
        """Calculate key sales metrics"""
        # Simulate realistic metrics
        total_revenue = 245678 + random.randint(-10000, 10000)
        forecasted_sales = total_revenue * 1.15  # 15% growth forecast
        active_customers = 8934 + random.randint(-100, 100)
        conversion_rate = 3.2 + random.uniform(-0.5, 0.5)
        
        return {
            'totalRevenue': total_revenue,
            'forecastedSales': round(forecasted_sales),
            'activeCustomers': active_customers,
            'conversionRate': round(conversion_rate, 1)
        }

# Initialize forecaster
forecaster = SalesForecaster()

@app.route('/')
def index():
    """Serve the dashboard"""
    return jsonify({'message': 'AI Sales Forecasting API', 'status': 'running'})

@app.route('/api/dashboard-data', methods=['GET'])
def get_dashboard_data():
    """Get comprehensive dashboard data"""
    try:
        period = request.args.get('period', default=30, type=int)
        
        # Generate historical data
        historical_data = forecaster.generate_historical_data(days=period)
        
        # Generate forecasts
        forecast_data = forecaster.calculate_forecast(historical_data, days_ahead=30)
        
        # Combine historical and forecast data
        combined_data = historical_data + forecast_data
        
        # Calculate metrics
        metrics = forecaster.calculate_metrics()
        
        # Sales by category (pie chart data)
        categories = [
            {'label': 'Electronics', 'value': 124500, 'color': '#667eea'},
            {'label': 'Clothing', 'value': 89500, 'color': '#f093fb'},
            {'label': 'Food & Beverages', 'value': 67500, 'color': '#4facfe'},
            {'label': 'Home & Garden', 'value': 54320, 'color': '#43e97b'},
            {'label': 'Sports', 'value': 32150, 'color': '#ffd93d'}
        ]
        
        # Regional sales data
        regional_data = {
            'labels': ['North', 'South', 'East', 'West', 'Central'],
            'sales': [45678, 52341, 48921, 64523, 41215]
        }
        
        response = {
            'success': True,
            'data': {
                **metrics,
                'forecastData': combined_data,
                'pieData': categories,
                'regionalData': regional_data
            }
        }
        
        return jsonify(response)
    
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/forecast', methods=['GET'])
def get_forecast():
    """Get sales forecast only"""
    try:
        days = request.args.get('days', default=30, type=int)
        forecast = forecaster.calculate_forecast([], days_ahead=days)
        
        return jsonify({
            'success': True,
            'forecast': forecast
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/insights', methods=['GET'])
def get_insights():
    """Get AI-generated insights"""
    insights = [
        {
            'type': 'trend',
            'severity': 'positive',
            'title': 'Optimistic Trend Detected',
            'message': 'Sales are projected to increase by 15.3% over the next 30 days based on historical patterns and seasonal factors.',
            'action': 'Consider increasing inventory levels to meet demand.'
        },
        {
            'type': 'opportunity',
            'severity': 'positive',
            'title': 'Peak Performance Period',
            'message': 'Next week shows high potential for sales with a 23% increase expected compared to the average.',
            'action': 'Plan marketing campaigns to maximize revenue during this period.'
        },
        {
            'type': 'alert',
            'severity': 'warning',
            'title': 'Inventory Alert',
            'message': 'Certain product categories may face stock shortages. Consider increasing inventory levels by 20%.',
            'action': 'Review inventory levels for Electronics and Clothing categories.'
        },
        {
            'type': 'opportunity',
            'severity': 'neutral',
            'title': 'Regional Opportunity',
            'message': 'West region shows exceptional performance with 15% above average sales.',
            'action': 'Consider expanding operations in the West region.'
        }
    ]
    
    return jsonify({
        'success': True,
        'insights': insights
    })

@app.route('/api/activity', methods=['GET'])
def get_activity():
    """Get recent sales activity"""
    activities = [
        {
            'icon': '💰',
            'text': 'New sale: Product A - $2,450',
            'time': '2 min ago',
            'type': 'sale'
        },
        {
            'icon': '👤',
            'text': 'New customer registration',
            'time': '15 min ago',
            'type': 'customer'
        },
        {
            'icon': '📊',
            'text': 'Monthly report generated',
            'time': '1 hour ago',
            'type': 'report'
        },
        {
            'icon': '🎯',
            'text': 'Campaign target reached',
            'time': '2 hours ago',
            'type': 'campaign'
        },
        {
            'icon': '📦',
            'text': 'Inventory updated',
            'time': '3 hours ago',
            'type': 'inventory'
        }
    ]
    
    return jsonify({
        'success': True,
        'activities': activities
    })

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'service': 'AI Sales Forecasting API'
    })

if __name__ == '__main__':
    print("🚀 Starting AI Sales Forecasting Dashboard API...")
    print("📊 Access the dashboard at: http://localhost:8080")
    print("🔗 API endpoint: http://localhost:5000/api/dashboard-data")
    app.run(debug=True, host='0.0.0.0', port=5000)
