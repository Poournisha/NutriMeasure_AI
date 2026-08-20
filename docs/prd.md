# Requirements Document

## 1. Application Overview

### 1.1 Application Name
NutriVision AI: A Deep Learning Framework for Food Image-Based Nutritional Assessment and Personalized Dietary Recommendations for Hostel Students Using Multimodal AI

### 1.2 Application Description
A web-based nutrition analysis system designed for hostel students to assess food nutritional value through image recognition, calculate BMI, receive personalized dietary recommendations, track weekly nutrition trends, and interact with an AI nutrition chatbot. The system focuses on Indian hostel food items and provides comprehensive nutrition management capabilities.

### 1.3 Core Objectives
- Enable food detection and classification from uploaded images
- Calculate nutritional content of detected foods
- Provide BMI-based personalized dietary recommendations
- Track and visualize weekly nutrition data
- Detect nutrient deficiencies and suggest corrective foods
- Offer AI-powered nutrition consultation

## 2. Users and Usage Scenarios

### 2.1 Target Users
- Hostel students seeking nutrition management
- Students with specific dietary goals (weight management, muscle building)
- Students concerned about nutrient deficiencies

### 2.2 Core Usage Scenarios
- Daily meal nutrition assessment after eating in hostel mess
- Weekly nutrition tracking and trend analysis
- Personalized meal planning based on BMI and activity level
- Nutrition consultation through AI chatbot
- Identifying and addressing nutrient deficiencies

## 3. Page Structure and Functional Description

### 3.1 Page Structure
```
NutriVision AI Web Application
├── Home
├── Upload Food Image
├── Nutrition Analysis
├── Personalized Recommendation
├── Weekly Dashboard
├── AI Chatbot
└── User Profile
```

### 3.2 Page Functions

#### 3.2.1 Home
- Display project overview and introduction
- Provide navigation to all modules
- Show key features and benefits

#### 3.2.2 Upload Food Image
- **Image Upload**: User uploads food image from device
- **Food Detection**: System detects multiple food items in image using simulated YOLOv8 output, outputs detected food names including Rice, Sambar, Egg Curry, Chapati, Idli, Dosa, etc.
- **Food Classification**: System classifies detected foods using simulated EfficientNetB0 results, recognizes 8+ Indian foods: Idli, Dosa, Pongal, Chapati, Lemon Rice, Sambar Rice, Curd Rice, Egg Curry
- **Portion Size Detection**: System estimates quantity for each detected food based on simulated contour analysis (e.g., Rice=250g, Chapati=2 pieces, Idli=3 pieces)
- **Detection Results Display**: Show detected food names, quantities, and classification results

#### 3.2.3 Nutrition Analysis
- **Nutrition Calculation**: Calculate complete nutritional content for detected foods including Calories, Protein, Carbs, Fat, Iron, Calcium using nutrition database
- **Detailed Breakdown**: Display nutritional values for each food item and total values
- **Meal Logging**: Save analyzed meal data to database with user_id, food_name, portion_size, calories, protein, date

#### 3.2.4 Personalized Recommendation
- **BMI-Based Recommendations**: Provide food suggestions based on user BMI category
  - Underweight: Recommend Eggs, Milk, Banana, Paneer
  - Overweight: Recommend Fruits, Salad, Low-calorie meals
  - Gym students: Recommend High protein meals with daily calorie/protein goals
- **Hostel Food Recommendations**: Suggest meals from common hostel mess menu
  - Breakfast: Idli, Dosa, Pongal
  - Lunch: Rice, Sambar Rice, Egg Curry
  - Dinner: Chapati, Curd Rice
- **AI Improvement Suggestions**: Provide recommendations to improve hostel meal nutrition
- **Nutrient Deficiency Detection**: Identify low Protein, Iron, Calcium based on logged meals, recommend specific foods to address each deficiency

#### 3.2.5 Weekly Dashboard
- **Interactive Charts**: Display weekly nutrition trends using Plotly charts
  - Daily calories chart
  - Protein intake chart
  - Fat intake chart
  - Iron intake chart
  - Calcium intake chart
- **Weekly Trend Analysis**: Show nutrition patterns and changes over the week
- **Data Retrieval**: Fetch weekly nutrition data from Weekly Reports collection in MongoDB Atlas

#### 3.2.6 AI Chatbot
- **Chat Interface**: Provide text input for user questions
- **Gemini API Integration**: Use Gemini API to generate responses
- **Nutrition Consultation**: Answer nutrition-related questions
- **Context-Aware Responses**: Provide information specific to Indian foods and hostel nutrition
- **Conversation History**: Display chat history during session

#### 3.2.7 User Profile
- **BMI Calculator**: 
  - Input fields: Height, Weight, Age, Gender, Activity Level
  - Calculate and display: BMI value, BMI category (Underweight/Normal/Overweight/Obese), TDEE (Total Daily Energy Expenditure)
- **Profile Management**: Display and update user information
- **Data Storage**: Save user profile data to Users collection in MongoDB Atlas (id, name, age, gender, height, weight, activity_level, BMI)

## 4. Business Rules and Logic

### 4.1 Food Detection and Classification
- System uses simulated YOLOv8 output for food detection
- System uses simulated EfficientNetB0 results for food classification
- Portion size estimation uses simulated contour analysis results
- Supported Indian foods include: Idli, Dosa, Pongal, Chapati, Lemon Rice, Sambar Rice, Curd Rice, Egg Curry, Rice, Sambar

### 4.2 Nutrition Calculation
- Nutrition database contains complete nutritional information for Indian foods
- Calculated nutrients include: Calories, Protein, Carbs, Fat, Iron, Calcium
- Total nutritional values are sum of all detected food items

### 4.3 BMI Calculation and Categorization
- BMI = Weight (kg) / (Height (m))²
- BMI Categories:
  - Underweight: BMI < 18.5
  - Normal: 18.5 ≤ BMI < 25
  - Overweight: 25 ≤ BMI < 30
  - Obese: BMI ≥ 30
- TDEE calculation considers age, gender, weight, height, and activity level

### 4.4 Personalized Recommendation Logic
- Recommendations are generated based on user BMI category
- Gym students receive high protein meal recommendations with specific daily calorie and protein targets
- Hostel food recommendations are based on typical mess menu items for breakfast, lunch, and dinner

### 4.5 Nutrient Deficiency Detection
- System analyzes logged meals to identify nutrient deficiencies
- Deficiency thresholds are based on recommended daily intake values
- System recommends specific foods to address detected deficiencies (e.g., low protein → eggs, paneer; low iron → spinach, lentils; low calcium → milk, yogurt)

### 4.6 Weekly Nutrition Tracking
- System aggregates daily meal data to generate weekly reports
- Weekly data includes total and average values for calories, protein, fat, iron, calcium
- Data is stored in Weekly Reports collection with week_no, user_id, and nutrient values

### 4.7 AI Chatbot Interaction
- Chatbot uses Gemini API for response generation
- Responses are context-aware and focus on Indian foods and hostel nutrition scenarios
- Chatbot can answer questions about nutrition, food recommendations, and dietary planning

### 4.8 Data Storage
- MongoDB Atlas is used for all data storage
- Users collection stores: id, name, age, gender, height, weight, activity_level, BMI
- Meals collection stores: meal_id, user_id, food_name, portion_size, calories, protein, date
- Weekly Reports collection stores: week_no, user_id, calories, protein, fat, iron, calcium

## 5. Exceptions and Boundary Cases

| Scenario | Handling |
|----------|----------|
| Image upload fails | Display error message, allow user to retry upload |
| No food detected in image | Inform user no food was detected, prompt to upload different image |
| Unrecognized food item | Display message that food is not in database, suggest manual entry or skip |
| Missing user profile data | Prompt user to complete profile before accessing personalized recommendations |
| BMI calculation with invalid inputs | Display validation error for height/weight/age fields |
| No meal data for weekly dashboard | Display message indicating no data available, prompt user to log meals |
| Gemini API request fails | Display error message in chatbot, suggest trying again later |
| Database connection error | Display system error message, log error for troubleshooting |
| Portion size estimation unavailable | Use default portion sizes for detected foods |
| Multiple users accessing simultaneously | System handles concurrent requests independently |

## 6. Acceptance Criteria

1. User opens Home page and navigates to Upload Food Image page
2. User uploads an image containing Indian hostel food items (e.g., Idli, Rice, Sambar)
3. System detects and classifies foods, estimates portion sizes, and displays results
4. User views Nutrition Analysis page showing complete nutritional breakdown (Calories, Protein, Carbs, Fat, Iron, Calcium) for detected foods
5. User completes profile on User Profile page by entering Height, Weight, Age, Gender, Activity Level, and system calculates BMI and TDEE
6. User views Personalized Recommendation page and receives BMI-based food recommendations and hostel meal suggestions
7. User logs meals over multiple days, then views Weekly Dashboard to see interactive charts showing weekly nutrition trends
8. User opens AI Chatbot page, asks a nutrition question about Indian foods, and receives context-aware response from Gemini API

## 7. Out of Scope for Current Release

- Actual YOLOv8 model training and deployment (using simulated output instead)
- Actual EfficientNetB0 model training and deployment (using simulated results instead)
- Real-time camera capture for food images
- Multi-language support beyond English
- Social features (sharing meals, comparing with friends)
- Integration with fitness tracking devices or apps
- Meal planning calendar with scheduled recommendations
- Grocery shopping list generation
- Recipe database and cooking instructions
- Allergen detection and warnings
- Integration with hostel mess management systems
- Mobile native applications (iOS/Android)
- Offline mode functionality
- Export nutrition reports to PDF or other formats
- User authentication and authorization (login/registration)
- Admin panel for managing food database
- Multi-user household or group nutrition tracking
- Integration with third-party nutrition APIs beyond Gemini
- Advanced analytics (monthly/yearly trends, goal tracking)
- Gamification features (badges, achievements, challenges)