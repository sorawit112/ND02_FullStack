// Robot states and their configurations
const ROBOT_STATES = ['Idle', 'Waiting', 'Navigating', 'Charging', 'Homing'];
const FACTORY_WIDTH = 800;
const FACTORY_HEIGHT = 600;

// Robot class to manage individual robot data and behavior
class Robot {
    constructor(id) {
        this.id = id;
        this.updateStatus();
    }

    updateStatus() {
        this.state = ROBOT_STATES[Math.floor(Math.random() * ROBOT_STATES.length)];
        this.battery = Math.floor(Math.random() * 100);
        this.weight = Math.floor(Math.random() * 500); // Weight in kg
        this.speed = Math.floor(Math.random() * 11); // Speed in km/h (max 10)
        // Generate positions with better margin from edges
        const margin = 40; // Minimum distance from edges
        this.position = {
            x: Math.floor(Math.random() * (FACTORY_WIDTH - margin * 2) + margin),
            y: Math.floor(Math.random() * (FACTORY_HEIGHT - margin * 2) + margin)
        };
        // Add direction in radians (0 to 2π)
        this.direction = Math.random() * 2 * Math.PI;
    }

    getBatteryStatus() {
        if (this.battery < 20) return 'critical';
        if (this.battery < 40) return 'low';
        if (this.battery < 70) return 'medium';
        return 'high';
    }
}

// Fleet management class
class RobotFleet {
    constructor(robotCount) {
        this.robots = Array.from({ length: robotCount }, (_, i) => new Robot(i + 1));
        this.filters = {
            states: new Set(['all']),
            battery: 'all'
        };
        this.sort = {
            by: 'id',
            ascending: true
        };
    }

    updateRobots() {
        this.robots.forEach(robot => robot.updateStatus());
        this.renderFleet();
    }

    filterRobots() {
        let filteredRobots = [...this.robots];

        // Apply state filter
        if (!this.filters.states.has('all')) {
            filteredRobots = filteredRobots.filter(robot => 
                this.filters.states.has(robot.state)
            );
        }

        // Apply battery filter
        if (this.filters.battery !== 'all') {
            filteredRobots = filteredRobots.filter(robot => {
                const status = robot.getBatteryStatus();
                return status === this.filters.battery;
            });
        }

        // Apply sorting
        filteredRobots.sort((a, b) => {
            let comparison = 0;
            switch (this.sort.by) {
                case 'battery':
                    comparison = a.battery - b.battery;
                    break;
                case 'weight':
                    comparison = a.weight - b.weight;
                    break;
                case 'speed':
                    comparison = a.speed - b.speed;
                    break;
                default:
                    comparison = a.id - b.id;
            }
            return this.sort.ascending ? comparison : -comparison;
        });

        return filteredRobots;
    }

    renderFleet() {
        this.renderMap();
        this.renderCards();
    }

    renderMap() {
        const mapElement = document.querySelector('.factory-map');
        mapElement.innerHTML = '';

        this.robots.forEach(robot => {
            const marker = document.createElement('div');
            marker.className = 'robot-marker';
            marker.textContent = robot.id;
            
            // Calculate positions ensuring robots stay within visible bounds
            // Account for marker size (assumed 30px) to prevent overflow
            const markerSize = 30;
            const maxLeft = 100 - ((markerSize / FACTORY_WIDTH) * 100);
            const maxTop = 100 - ((markerSize / FACTORY_HEIGHT) * 100);
            
            // Convert absolute positions to percentages while respecting boundaries
            const leftPercent = Math.min(Math.max(0, (robot.position.x / FACTORY_WIDTH) * 100), maxLeft);
            const topPercent = Math.min(Math.max(0, (robot.position.y / FACTORY_HEIGHT) * 100), maxTop);
            
            marker.style.left = `${leftPercent}%`;
            marker.style.top = `${topPercent}%`;
            marker.style.backgroundColor = this.getStateColor(robot.state);
            
            marker.title = `Robot ${robot.id}\nState: ${robot.state}\nBattery: ${robot.battery}%`;
            mapElement.appendChild(marker);
        });
    }

    renderCards() {
        const cardsContainer = document.querySelector('.robot-cards');
        cardsContainer.innerHTML = '';

        const filteredRobots = this.filterRobots();

        filteredRobots.forEach(robot => {
            const card = document.createElement('div');
            card.className = 'robot-card';
            card.innerHTML = `
                <h3>
                    Robot ${robot.id}
                    <span class="status-indicator ${robot.state}"></span>
                </h3>
                <div class="status-row">
                    <span>Status: ${robot.state}</span>
                </div>
                <div class="status-row">
                    <span>Battery:</span>
                    <div class="battery-bar">
                        <div class="battery-level battery-${robot.getBatteryStatus()}" 
                             style="width: ${robot.battery}%"></div>
                    </div>
                </div>
                <div class="status-row">
                    <span>Weight:</span>
                    <span>${robot.weight} kg</span>
                </div>
                <div class="status-row">
                    <span>Speed:</span>
                    <span>${robot.speed.toFixed(0)} km/h</span>
                </div>
            `;
            cardsContainer.appendChild(card);
        });
    }

    getStateColor(state) {
        const colors = {
            'Idle': '#808080',
            'Waiting': '#FFA500',
            'Navigating': '#4CAF50',
            'Charging': '#2196F3',
            'Homing': '#9C27B0'
        };
        return colors[state] || '#808080';
    }
}

// Initialize the application
const fleet = new RobotFleet(10);

// Set up event listeners
document.getElementById('stateFilter').addEventListener('change', (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions).map(option => option.value);
    fleet.filters.states = new Set(selectedOptions);
    fleet.renderFleet();
});

document.getElementById('batteryFilter').addEventListener('change', (e) => {
    fleet.filters.battery = e.target.value;
    fleet.renderFleet();
});

document.getElementById('sortBy').addEventListener('change', (e) => {
    fleet.sort.by = e.target.value;
    fleet.renderFleet();
});

document.getElementById('sortOrder').addEventListener('click', (e) => {
    fleet.sort.ascending = !fleet.sort.ascending;
    e.target.textContent = fleet.sort.ascending ? '↑' : '↓';
    fleet.renderFleet();
});

// Random update button
document.getElementById('randomButton').addEventListener('click', () => {
    // Add animation class to button
    const button = document.getElementById('randomButton');
    button.style.backgroundColor = '#218838';
    button.textContent = 'Updating...';
    
    // Update robots
    fleet.updateRobots();
    
    // Reset button after short delay
    setTimeout(() => {
        button.style.backgroundColor = '#28a745';
        button.textContent = 'Random Update';
    }, 500);
});

// Initial render
fleet.renderFleet();