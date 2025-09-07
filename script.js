// Data and Global Variables Section
const ewasteDatabase = [
    {
        id: 'laptop',
        name: 'Laptop Computer',
        category: 'computers',
        description: 'A portable personal computer.',
        environmentalImpact: 'high',
        disposalMethods: ['Electronics recycling center', 'Manufacturer recycling program', 'Certified data destruction service'],
        recyclingInfo: 'Contains a battery, LCD screen, hard drive, and precious metals.',
        reuseOptions: ['Donate to schools', 'Refurbish and resell', 'Repurpose as a server'],
        hazardous: true,
        components: ['Li-ion battery', 'LCD screen', 'Hard drive', 'Motherboard', 'Keyboard'],
        estimatedLifespan: '3-5 years'
    },
    {
        id: 'smartphone',
        name: 'Smartphone',
        category: 'mobile',
        description: 'A mobile phone with an advanced mobile operating system.',
        environmentalImpact: 'critical',
        disposalMethods: ['Electronics recycling center', 'Retailer take-back program', 'Mail-in recycling program'],
        recyclingInfo: 'Contains a battery, precious metals, and rare earth elements.',
        reuseOptions: ['Trade-in for a new phone', 'Sell or give to someone else', 'Use as a media player or camera'],
        hazardous: true,
        components: ['Li-ion battery', 'OLED/LCD screen', 'Processor', 'Circuit boards', 'Camera module'],
        estimatedLifespan: '2-4 years'
    },
    {
        id: 'tv',
        name: 'Flat Screen TV',
        category: 'entertainment',
        description: 'A television with a flat screen, such as LED, LCD, or Plasma.',
        environmentalImpact: 'high',
        disposalMethods: ['Electronics recycling center', 'Municipal hazardous waste collection', 'Specialized e-waste events'],
        recyclingInfo: 'Contains glass, plastic, circuit boards, and sometimes mercury in older backlights.',
        reuseOptions: ['Donate to a community center', 'Sell if still functional', 'Use as a large monitor'],
        hazardous: true,
        components: ['LCD/LED panel', 'Circuit boards', 'Plastic casing', 'Power supply', 'Glass screen'],
        estimatedLifespan: '7-10 years'
    },
    {
        id: 'scanner',
        name: 'Document Scanner',
        category: 'office',
        description: 'Device that optically scans images, printed text, or objects.',
        environmentalImpact: 'medium',
        disposalMethods: ['Electronics recycling', 'Office equipment disposal', 'Manufacturer recycling'],
        recyclingInfo: 'Contains CCD sensors, motors, and electronic components.',
        reuseOptions: ['Continue using for archives', 'Donate to organizations', 'Art digitization projects'],
        hazardous: false,
        components: ['CCD sensor', 'Stepper motors', 'Glass bed', 'Circuit boards', 'Light source'],
        estimatedLifespan: '5-10 years'
    },
    {
        id: 'fax-machine',
        name: 'Fax Machine',
        category: 'office',
        description: 'Device for transmitting documents over telephone lines',
        environmentalImpact: 'medium',
        disposalMethods: ['Office equipment recycling', 'Electronics collection events', 'Scrap electronics dealer'],
        recyclingInfo: 'Contains modem components, motors, and print mechanisms.',
        reuseOptions: ['Limited - mostly obsolete technology', 'Historical/museum donation'],
        hazardous: false,
        components: ['Modem', 'Print mechanism', 'Scanner', 'Circuit boards', 'Phone components'],
        estimatedLifespan: '7-12 years'
    },
    {
        id: 'projector',
        name: 'Digital Projector',
        category: 'office',
        description: 'Device for displaying images and video on large screens',
        environmentalImpact: 'high',
        disposalMethods: ['Electronics recycling center', 'AV equipment specialists', 'Educational institution donation'],
        recyclingInfo: 'Contains lamp assemblies with mercury, optical components, and electronics.',
        reuseOptions: ['Educational settings', 'Home theater setup', 'Lamp replacement and continued use'],
        hazardous: true,
        components: ['Mercury lamp', 'Optical lens system', 'Circuit boards', 'Cooling fans', 'Metal housing'],
        estimatedLifespan: '3-8 years'
    },
    {
        id: 'headphones',
        name: 'Headphones/Earbuds',
        category: 'entertainment',
        description: 'Audio devices worn over or in the ears',
        environmentalImpact: 'medium',
        disposalMethods: ['Electronics recycling bin', 'Audio equipment specialist', 'Small electronics collection'],
        recyclingInfo: 'Drivers contain rare earth magnets. Cables contain copper wire.',
        reuseOptions: ['Repair worn components', 'Donate to music programs', 'Parts for DIY audio projects'],
        hazardous: false,
        components: ['Drivers', 'Headband', 'Ear cups', 'Cable', 'Connector'],
        estimatedLifespan: '2-5 years'
    },
    {
        id: 'router',
        name: 'WiFi Router',
        category: 'computers',
        description: 'Device for creating wireless internet networks',
        environmentalImpact: 'medium',
        disposalMethods: ['Electronics recycling', 'ISP equipment return', 'Network equipment specialists'],
        recyclingInfo: 'Contains circuit boards, antennas, and plastic components.',
        reuseOptions: ['Backup router', 'Range extender conversion', 'Guest network device'],
        hazardous: false,
        components: ['Circuit board', 'Antennas', 'Power supply', 'Ethernet ports', 'Plastic casing'],
        estimatedLifespan: '3-6 years'
    }
];

const recyclingCenters = [
    {
        id: '1',
        name: 'SM City Davao E-Waste Collection',
        address: '2nd Floor, Cyberzone area, SM City Davao, Davao City',
        phone: 'Not Applicable',
        hours: 'Mall Hours',
        acceptedItems: ['Mobile Phones', 'Chargers', 'Cords', 'Small Gadgets'],
        distance: 'SM City Davao',
        rating: 5,
        specialties: ['Small Electronics', 'Drop-off Box']
    },
    {
        id: '2',
        name: 'SM Lanang Premier E-Waste Collection',
        address: '3rd Floor, Cyberzone area, SM Lanang Premier, Davao City',
        phone: 'Not Applicable',
        hours: 'Mall Hours',
        acceptedItems: ['Mobile Phones', 'Chargers', 'Cords', 'Small Gadgets'],
        distance: 'SM Lanang Premier',
        rating: 5,
        specialties: ['Small Electronics', 'Drop-off Box']
    },
    {
        id: '3',
        name: 'Abreeza Mall E-Waste Drop-off',
        address: '2nd Floor, near the Globe store, Abreeza Mall, Davao City',
        phone: 'Not Applicable',
        hours: 'Mall Hours',
        acceptedItems: ['E-Waste'],
        distance: 'Abreeza Mall',
        rating: 5,
        specialties: ['Small Electronics', 'Drop-off Box']
    },
    {
        id: '4',
        name: 'Samsung Customer Service Center',
        address: '73A Rizal Extension, Davao City',
        phone: '1-800-10-7267864',
        hours: 'Mon-Sun: 9AM-6PM',
        acceptedItems: ['Samsung Products'],
        distance: '73A Rizal Extension',
        rating: 4.8,
        specialties: ['Samsung E-waste', 'Authorized Disposal']
    },
    {
        id: '5',
        name: 'Banana Telecommunication, Inc.',
        address: 'Brgy 20-B Bajada Insperia Condominium, Davao City',
        phone: '(555) 345-6789',
        hours: 'Mon-Sat: 9AM-5PM',
        acceptedItems: ['Samsung Products'],
        distance: 'Brgy 20-B Bajada',
        rating: 4.7,
        specialties: ['Samsung E-waste', 'Authorized Disposal']
    },
    {
        id: '6',
        name: 'Mystic Electronics Repair Center',
        address: 'V3A Bldg. 73A Rizal Extension, Barangay 35-D, Poblacion District, Davao City',
        phone: '(555) 345-6789',
        hours: 'Mon-Sat: 9AM-5PM',
        acceptedItems: ['Samsung Products'],
        distance: 'V3A Bldg. 73A Rizal Extension',
        rating: 4.6,
        specialties: ['Samsung E-waste', 'Authorized Disposal']
    }
];

let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let tasks = [];
let calendarEvents = [];
let filteredItems = [...ewasteDatabase];

document.addEventListener('DOMContentLoaded', function() {
    loadStoredData();
    displayItems(filteredItems);
    displayRecyclingCenters();
    displayTasks();
    displayCalendar();
    setupNavigation();
});

function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('main section');
    
    // Set up initial display
    function showSection(sectionId) {
        sections.forEach(section => {
            section.style.display = 'none';
        });
        document.getElementById(sectionId).style.display = 'block';
    }
    
    // Handle link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            showSection(targetId);
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
    
    // Show home section on initial load
    showSection('home');
}

function searchItems() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    filteredItems = ewasteDatabase.filter(item => 
        item.name.toLowerCase().includes(searchTerm) ||
        item.description.toLowerCase().includes(searchTerm) ||
        item.category.toLowerCase().includes(searchTerm)
    );
    displayItems(filteredItems);
}

function filterItems() {
    const categoryFilter = document.getElementById('categoryFilter').value;
    const impactFilter = document.getElementById('impactFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    
    filteredItems = ewasteDatabase.filter(item => {
        const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
        const matchesImpact = impactFilter === 'all' || item.environmentalImpact === impactFilter;
        const matchesSearch = searchTerm === '' || 
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm);
        
        return matchesCategory && matchesImpact && matchesSearch;
    });
    
    displayItems(filteredItems);
}

function displayItems(items) {
    const itemsGrid = document.getElementById('itemsGrid');
    if (items.length === 0) {
        itemsGrid.innerHTML = `
            <div class="no-results">
                <h3>No items found</h3>
                <p>Try adjusting your search terms or filters</p>
            </div>
        `;
        return;
    }
    
    itemsGrid.innerHTML = items.map(item => `
        <div class="item-card" data-category="${item.category}" data-impact="${item.environmentalImpact}">
            <div class="item-header">
                <h3 class="item-title">${item.name}</h3>
                <span class="impact-badge impact-${item.environmentalImpact}">
                    ${getImpactIcon(item.environmentalImpact)} ${formatImpact(item.environmentalImpact)}
                </span>
            </div>
            <div class="item-category">${formatCategory(item.category)}</div>
            <p class="item-description">${item.description}</p>
            <div class="disposal-methods">
                <h4>🔄 Disposal Methods:</h4>
                <ul>
                    ${item.disposalMethods.slice(0, 2).map(method => `<li>${method}</li>`).join('')}
                    ${item.disposalMethods.length > 2 ? `<li style="color: var(--primary-green);">+ ${item.disposalMethods.length - 2} more methods</li>` : ''}
                </ul>
            </div>
            <div class="item-badges">
                ${item.hazardous ? '<span class="badge badge-hazardous">⚠️ Hazardous</span>' : ''}
                ${item.reuseOptions.length > 0 ? '<span class="badge badge-reusable">🔄 Reusable</span>' : ''}
            </div>
            <button class="view-details-btn" onclick="viewItemDetails('${item.id}')">
                View Full Details
            </button>
        </div>
    `).join('');
}

function viewItemDetails(itemId) {
    const item = ewasteDatabase.find(i => i.id === itemId);
    if (!item) return;
    const detailWindow = window.open('', '_blank');
    detailWindow.document.write(generateItemDetailPage(item));
    detailWindow.document.close();
}

function generateItemDetailPage(item) {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${item.name} - E-Waste Details | E-Route</title>
    <style>${getDetailPageStyles()}</style>
</head>
<body>
    <nav class="detail-navbar">
        <div class="container detail-nav-container">
            <h1>🌱 E-Route</h1>
            <button onclick="window.close()" class="close-btn">✕ Close</button>
        </div>
    </nav>
    <main class="detail-main">
        <div class="container">
            <div class="detail-header">
                <div class="header-content">
                    <h1>${item.name}</h1>
                    <p class="category">${formatCategory(item.category)}</p>
                    <p class="description">${item.description}</p>
                </div>
                <div class="impact-info">
                    <span class="impact-badge impact-${item.environmentalImpact}">
                        ${getImpactIcon(item.environmentalImpact)} ${formatImpact(item.environmentalImpact)} Impact
                    </span>
                </div>
            </div>
            <div class="detail-grid">
                <div class="main-content">
                    <div class="info-cards">
                        <div class="info-card">
                            <h3>⏱️ Estimated Lifespan</h3>
                            <p class="highlight">${item.estimatedLifespan}</p>
                        </div>
                        <div class="info-card">
                            <h3>⚠️ Safety Status</h3>
                            <p class="highlight ${item.hazardous ? 'hazardous' : 'safe'}">
                                ${item.hazardous ? '⚠️ Hazardous Material' : '✅ Non-Hazardous'}
                            </p>
                        </div>
                    </div>
                    <div class="detail-section">
                        <h2>♻️ Disposal Methods</h2>
                        <p class="section-description">Safe and responsible ways to dispose of this item</p>
                        <ol class="disposal-list">
                            ${item.disposalMethods.map((method, index) => `
                                <li class="disposal-item">
                                    <span class="step-number">${index + 1}</span>
                                    <span class="step-text">${method}</span>
                                </li>
                            `).join('')}
                        </ol>
                    </div>
                    ${item.reuseOptions.length > 0 ? `
                    <div class="detail-section">
                        <h2>💡 Reuse & Repurpose Ideas</h2>
                        <p class="section-description">Creative ways to extend this item's life before disposal</p>
                        <div class="reuse-grid">
                            ${item.reuseOptions.map(option => `
                                <div class="reuse-item">
                                    <span class="reuse-icon">🔄</span>
                                    <span class="reuse-text">${option}</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    ` : ''}
                    <div class="detail-section">
                        <h2>🔧 Components & Materials</h2>
                        <p class="section-description">Key components that make up this item</p>
                        <div class="components-grid">
                            ${item.components.map(component => `
                                <span class="component-tag">${component}</span>
                            `).join('')}
                        </div>
                    </div>
                </div>
                <div class="sidebar">
                    <div class="sidebar-card">
                        <h3>Quick Actions</h3>
                        <button class="action-btn" onclick="alert('Feature coming soon!')">
                            📍 Find Recycling Centers
                        </button>
                        <button class="action-btn outline" onclick="alert('Feature coming soon!')">
                            📅 Schedule Disposal
                        </button>
                    </div>
                    <div class="sidebar-card">
                        <h3>Recycling Information</h3>
                        <p class="recycling-info">${item.recyclingInfo}</p>
                    </div>
                    <div class="sidebar-card">
                        <h3>Environmental Impact</h3>
                        <div class="impact-details">
                            <div class="impact-level">
                                <span>Impact Level:</span>
                                <span class="impact-badge impact-${item.environmentalImpact}">
                                    ${formatImpact(item.environmentalImpact)}
                                </span>
                            </div>
                            <p class="impact-description">
                                ${getImpactDescription(item.environmentalImpact)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </main>
    <footer class="footer">
        <div class="container">
            <p>© 2024 E-Route. Making electronic waste management accessible and responsible.</p>
        </div>
    </footer>
</body>
</html>
    `;
}

function displayRecyclingCenters() {
    const centersList = document.getElementById('centersList');
    centersList.innerHTML = recyclingCenters.map(center => `
        <div class="center-card">
            <div class="center-header">
                <div>
                    <h3 class="center-title">${center.name}</h3>
                    <p class="center-address">📍 ${center.address}</p>
                </div>
                <div class="center-info-summary">
                    <div class="center-distance">${center.distance} miles away</div>
                    <div class="center-rating">⭐ ${center.rating}</div>
                </div>
            </div>
            <div class="center-info">
                <div>
                    <h4>📞 Contact</h4>
                    <p>${center.phone}</p>
                    <p>🕒 ${center.hours}</p>
                </div>
                <div>
                    <h4>Accepted Items</h4>
                    <div class="item-tags">
                        ${center.acceptedItems.map(item => `<span class="item-tag">${item}</span>`).join('')}
                    </div>
                </div>
                <div>
                    <h4>Specialties</h4>
                    <div class="specialty-tags">
                        ${center.specialties.map(specialty => `<span class="specialty-tag">${specialty}</span>`).join('')}
                    </div>
                </div>
            </div>
            <div class="center-actions">
                <button class="btn btn-primary" onclick="getDirections('${center.address}')">
                    🧭 Get Directions
                </button>
                <button class="btn btn-outline" onclick="callCenter('${center.phone}')">
                    📞 Call Center
                </button>
            </div>
        </div>
    `).join('');
}

function addTask() {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
    if (taskText) {
        const task = {
            id: Date.now(),
            text: taskText,
            completed: false,
            category: 'general',
            dateAdded: new Date()
        };
        tasks.push(task);
        taskInput.value = '';
        displayTasks();
        saveData();
    }
}

function displayTasks() {
    const tasksList = document.getElementById('tasksList');
    if (tasks.length === 0) {
        tasksList.innerHTML = '<p class="no-tasks">No disposal tasks yet. Add one above!</p>';
        return;
    }
    tasksList.innerHTML = tasks.map(task => `
        <div class="task-item ${task.completed ? 'task-completed' : ''}">
            <span class="task-text">${task.text}</span>
            <div class="task-actions">
                <button onclick="toggleTask(${task.id})" class="task-btn ${task.completed ? 'undo' : 'complete'}">
                    ${task.completed ? '↶' : '✓'}
                </button>
                <button onclick="deleteTask(${task.id})" class="task-btn delete">
                    🗑️
                </button>
            </div>
        </div>
    `).join('');
}

function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        displayTasks();
        saveData();
    }
}

function deleteTask(taskId) {
    tasks = tasks.filter(t => t.id !== taskId);
    displayTasks();
    saveData();
}

function displayCalendar() {
    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthElement = document.getElementById('currentMonth');
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    currentMonthElement.textContent = `${monthNames[currentMonth]} ${currentYear}`;
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDay = firstDay.getDay();
    let calendarHTML = '';
    const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    dayHeaders.forEach(day => {
        calendarHTML += `<div class="calendar-header">${day}</div>`;
    });
    for (let i = 0; i < startingDay; i++) {
        calendarHTML += '<div class="calendar-day other-month"></div>';
    }
    for (let day = 1; day <= daysInMonth; day++) {
        const hasEvent = calendarEvents.some(event => {
            const eventDate = new Date(event.date);
            return eventDate.getMonth() === currentMonth &&
                   eventDate.getFullYear() === currentYear &&
                   eventDate.getDate() === day;
        });
        calendarHTML += `
            <div class="calendar-day ${hasEvent ? 'has-event' : ''}" 
                 onclick="selectCalendarDay(${day})">
                ${day}
            </div>
        `;
    }
    calendarGrid.innerHTML = calendarHTML;
}

function previousMonth() {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    displayCalendar();
}

function nextMonth() {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    displayCalendar();
}

function selectCalendarDay(day) {
    const eventTitle = prompt(`Add event for ${currentMonth + 1}/${day}/${currentYear}:`);
    if (eventTitle) {
        const event = {
            id: Date.now(),
            title: eventTitle,
            date: new Date(currentYear, currentMonth, day),
            category: 'disposal'
        };
        calendarEvents.push(event);
        displayCalendar();
        saveData();
    }
}

function formatCategory(category) {
    const categoryMap = {
        'mobile': 'Mobile Devices',
        'computers': 'Computers & IT',
        'appliances': 'Household Appliances',
        'entertainment': 'Entertainment Electronics',
        'components': 'Components & Parts',
        'office': 'Office Equipment'
    };
    return categoryMap[category] || category;
}

function formatImpact(impact) {
    return impact.charAt(0).toUpperCase() + impact.slice(1).replace('-', ' ');
}

function getImpactIcon(impact) {
    if (impact === 'critical' || impact === 'very-high') {
        return '⚠️';
    }
    return '✅';
}

function getImpactDescription(impact) {
    const descriptions = {
        'critical': 'Requires immediate proper disposal to prevent severe environmental damage.',
        'very-high': 'High potential for environmental harm if not disposed of properly.',
        'high': 'Significant environmental impact requires careful disposal.',
        'medium': 'Moderate environmental impact. Proper disposal recommended.',
        'low': 'Lower environmental risk but still requires responsible disposal.'
    };
    return descriptions[impact] || '';
}

function getDirections(address) {
    const encodedAddress = encodeURIComponent(address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedAddress}`, '_blank');
}

function callCenter(phone) {
    window.location.href = `tel:${phone}`;
}

function saveData() {
    localStorage.setItem('eroute-tasks', JSON.stringify(tasks));
    localStorage.setItem('eroute-events', JSON.stringify(calendarEvents));
}

function loadStoredData() {
    const storedTasks = localStorage.getItem('eroute-tasks');
    const storedEvents = localStorage.getItem('eroute-events');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
    if (storedEvents) {
        calendarEvents = JSON.parse(storedEvents).map(event => ({
            ...event,
            date: new Date(event.date)
        }));
    }
}

function getDetailPageStyles() {
    return `
        * { margin: 0; padding: 0; box-sizing: border-box; }
        
        :root {
            --primary-green: #2ecc71;
            --primary-dark-green: #27ae60;
            --secondary-blue: #3498db;
            --accent-orange: #e67e22;
            --background-light: #ffffff;
            --background-dark: #ecf0f1;
            --text-dark: #2c3e50;
            --text-medium: #7f8c8d;
            --border-light: #e0e0e0;
            --shadow-light: rgba(0, 0, 0, 0.08);
            --shadow-hover: rgba(0, 0, 0, 0.15);
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            color: var(--text-dark);
            background-color: var(--f0f2f5);
        }
        
        .detail-navbar {
            background: var(--background-light);
            box-shadow: 0 3px 10px var(--shadow-light);
            padding: 1rem 0;
        }
        
        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 1.5rem;
        }
        
        .detail-nav-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .detail-nav-container h1 {
            color: var(--primary-green);
            font-size: 1.5rem;
        }
        
        .close-btn {
            padding: 0.6rem 1.2rem;
            background: #e74c3c;
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-weight: 600;
            transition: background-color 0.3s ease;
        }
        
        .close-btn:hover {
            background: #c0392b;
        }
        
        .detail-main {
            padding: 2rem 0;
        }
        
        .detail-header {
            background: var(--background-light);
            border-radius: 10px;
            padding: 2rem;
            margin-bottom: 2rem;
            display: flex;
            flex-wrap: wrap;
            justify-content: space-between;
            align-items: center;
            box-shadow: 0 5px 15px var(--shadow-light);
        }
        
        .detail-header .header-content {
            flex-basis: 70%;
            min-width: 280px;
        }
        
        .detail-header .impact-info {
            flex-basis: 25%;
            text-align: right;
            min-width: 150px;
        }
        
        .detail-header h1 {
            font-size: 2.8rem;
            color: var(--text-dark);
            margin-bottom: 0.5rem;
        }
        
        .detail-header .category {
            color: var(--primary-green);
            font-size: 1.1rem;
            margin-bottom: 0.8rem;
            font-weight: 600;
        }
        
        .detail-header .description {
            font-size: 1.1rem;
            color: var(--text-medium);
        }
        
        .detail-grid {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 2rem;
        }
        
        .info-cards {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1.5rem;
            margin-bottom: 2rem;
        }
        
        .info-card {
            background: var(--background-light);
            padding: 1.5rem;
            border-radius: 10px;
            box-shadow: 0 3px 10px var(--shadow-light);
            text-align: center;
        }
        
        .info-card h3 {
            margin-bottom: 0.8rem;
            color: var(--text-dark);
            font-size: 1.1rem;
        }
        
        .info-card .highlight {
            font-size: 1.8rem;
            font-weight: 700;
            color: var(--primary-green);
        }
        
        .info-card .hazardous {
            color: #e74c3c;
        }
        .info-card .safe {
            color: var(--primary-green);
        }
        
        .detail-section {
            background: var(--background-light);
            padding: 2rem;
            border-radius: 10px;
            margin-bottom: 2rem;
            box-shadow: 0 5px 15px var(--shadow-light);
        }
        
        .detail-section h2 {
            margin-bottom: 1rem;
            color: var(--text-dark);
            font-size: 1.8rem;
            border-bottom: 2px solid var(--border-light);
            padding-bottom: 0.5rem;
        }
        
        .detail-section .section-description {
            color: var(--text-medium);
            margin-bottom: 1.5rem;
            font-size: 1rem;
        }
        
        .disposal-list {
            list-style: none;
            padding: 0;
        }
        
        .disposal-item {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            padding: 1rem;
            background: var(--background-dark);
            border-radius: 8px;
            margin-bottom: 0.8rem;
            box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
        }
        
        .step-number {
            background: var(--primary-green);
            color: white;
            border-radius: 50%;
            width: 2.2rem;
            height: 2.2rem;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            flex-shrink: 0;
            font-size: 1rem;
        }
        
        .step-text {
            color: var(--text-dark);
            font-size: 1rem;
        }
        
        .reuse-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
        }
        
        .reuse-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 1rem;
            background: rgba(46, 204, 113, 0.1);
            border-radius: 8px;
            border: 1px solid var(--primary-green);
            color: var(--text-dark);
        }
        
        .reuse-icon {
            font-size: 1.5rem;
            color: var(--primary-dark-green);
        }
        
        .component-tag {
            padding: 0.6rem 1.2rem;
            background: var(--background-dark);
            border: 1px solid var(--border-light);
            border-radius: 20px;
            font-size: 0.9rem;
            color: var(--text-dark);
            transition: background-color 0.3s ease, border-color 0.3s ease;
        }
        
        .component-tag:hover {
            background-color: var(--primary-green);
            color: white;
            border-color: var(--primary-green);
        }
        
        .sidebar .sidebar-card {
            background: var(--background-light);
            padding: 1.5rem;
            border-radius: 10px;
            box-shadow: 0 3px 10px var(--shadow-light);
            margin-bottom: 1.5rem;
        }
        
        .sidebar-card h3 {
            margin-bottom: 1rem;
            color: var(--text-dark);
            font-size: 1.2rem;
        }
        
        .sidebar-card .action-btn {
            width: 100%;
            padding: 0.8rem 1rem;
            margin-bottom: 0.8rem;
            border-radius: 5px;
            font-weight: 600;
            font-size: 0.95rem;
            transition: all 0.3s ease;
        }
        
        .sidebar-card .action-btn:last-child {
            margin-bottom: 0;
        }
        
        .sidebar-card .action-btn.outline {
            background: transparent;
            color: var(--primary-green);
            border: 1px solid var(--primary-green);
        }
        
        .sidebar-card .action-btn.outline:hover {
            background-color: var(--primary-green);
            color: white;
            box-shadow: 0 4px 10px rgba(46, 204, 113, 0.4);
        }
        
        .sidebar-card .recycling-info {
            font-size: 0.9rem;
            color: var(--text-medium);
        }
        
        .sidebar-card .impact-details .impact-badge {
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            font-size: 0.85rem;
            font-weight: 700;
            color: white;
        }
        
        .sidebar-card .impact-description {
            font-size: 0.85rem;
            color: var(--text-medium);
            margin-top: 0.5rem;
        }
        
        .footer {
            background: var(--text-dark);
            color: var(--background-light);
            text-align: center;
            padding: 2rem 0;
            margin-top: 3rem;
            box-shadow: 0 -3px 10px var(--shadow-light);
        }
        
        .footer p {
            font-size: 0.9rem;
            opacity: 0.8;
        }
        
        @media (max-width: 992px) {
            .detail-grid {
                grid-template-columns: 1fr;
            }
        }
        
        @media (max-width: 768px) {
            .detail-header {
                flex-direction: column;
                align-items: flex-start;
            }
            .detail-header .impact-info {
                text-align: left;
                margin-top: 1rem;
            }
        }
    `;
}

document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        if (e.target.id === 'searchInput') {
            searchItems();
        } else if (e.target.id === 'taskInput') {
            addTask();
        }
    }
});