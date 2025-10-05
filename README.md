# ND02_FullStack

Course: https://drsanti.github.io/kmutt-non-degree-2025/nd2025/nd02/index.html

## WP1_DemoWebApp: AMR Fleet Status Visualization

### Overview
This web application provides a real-time visualization of an Autonomous Mobile Robot (AMR) fleet status. It features an interactive map display showing robot positions and a detailed status card system for monitoring individual robots.

### Features
- **Interactive Factory Map**
  - Real-time robot position visualization
  - Color-coded robot states
  - Responsive robot markers that scale with viewport size
  - Hover effects for better interaction

- **Robot Status Cards**
  - Detailed information for each robot including:
    - Current state (Idle, Waiting, Navigating, Charging, Homing)
    - Battery level with visual indicator
    - Current weight load
    - Speed in km/h

- **Filtering and Sorting**
  - Filter robots by state
  - Filter by battery status
  - Sort by various parameters (ID, battery, weight, speed)
  - Ascending/descending sort options

- **Responsive Design**
  - Adaptive layout for different screen sizes
  - Responsive robot markers
  - Optimized spacing and positioning

### Technical Details
- Built with vanilla JavaScript, HTML5, and CSS3
- No external dependencies required
- CSS Grid and Flexbox for responsive layouts
- Real-time updates via random state generation (demo purpose)

### Development Notes
This application was developed with assistance from GitHub Copilot, demonstrating the potential of AI-assisted development in creating interactive web applications. The collaboration between human developer and AI agent resulted in:
- Clean, maintainable code structure
- Responsive design implementation
- Efficient state management
- Optimized rendering performance

### Usage
Simply open the `WP1_DemoWebApp/index.html` file in a modern web browser. The application will start automatically, showing:
1. A factory map with robot positions
2. Status cards for each robot
3. Filter and sort controls at the top

Click the "Random Update" button to simulate robot state changes.

### Future Enhancements
- Real-time data integration with actual AMR fleet
- Historical data tracking and visualization
- Path planning visualization
- Performance metrics and analytics
- Advanced filtering and search capabilities