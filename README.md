# ⏱️ Stopwatch Web Application (SCT_WD_02)

A modern and responsive **Stopwatch Web Application** developed using **Spring Boot**, **HTML**, **CSS**, and **JavaScript**. The application enables users to accurately measure elapsed time with millisecond precision, record lap times, and control the stopwatch through an intuitive and responsive interface.

This project was developed as part of the **SkillCraft Technology Web Development Internship – Task 02 (SCT_WD_02)**.

---

## ✨ Features

* ▶️ Start the stopwatch
* ⏸️ Pause the stopwatch
* 🔄 Reset the stopwatch
* 📝 Record multiple lap times
* ⏱️ Millisecond precision
* 🎨 Modern and responsive user interface
* ⚡ Smooth stopwatch functionality using JavaScript
* 🌐 Spring Boot MVC architecture
* 📱 Compatible with desktop and mobile browsers

---

## 🛠️ Tech Stack

### Backend

* Java
* Spring Boot
* Spring MVC
* Maven

### Frontend

* HTML5
* CSS3
* JavaScript

### Development Tools

* IntelliJ IDEA
* Git
* GitHub

---

## 📂 Project Structure

```text
stopwatch
│
├── pom.xml
│
└── src
    └── main
        ├── java
        │   └── com
        │       └── example
        │           └── stopwatch
        │               ├── StopwatchApplication.java
        │               ├── controller
        │               │     └── WebController.java
        │               ├── model
        │               │     └── LapRecord.java
        │               └── service
        │                     └── StopwatchService.java
        │
        └── resources
            ├── templates
            │      └── index.html
            │
            ├── static
            │      ├── css
            │      │     └── style.css
            │      │
            │      ├── js
            │      │     ├── stopwatch.js
            │      │     ├── ui.js
            │      │     └── app.js
            │      │
            │      └── images
            │
            └── application.properties
```

---

## 🚀 Getting Started

### Prerequisites

* Java 17 or later
* Maven
* IntelliJ IDEA (Recommended)

### Clone the Repository

```bash
git clone https://github.com/ultimaterohit99/SCT_WD_02.git
```

### Open the Project

Import the project into IntelliJ IDEA as a Maven project.

### Run the Application

Run the following command:

```bash
mvn spring-boot:run
```

Or run the `StopwatchApplication.java` class directly from IntelliJ IDEA.

### Open in Browser

```
http://localhost:8080
```

---

## ⚙️ Application Workflow

1. Launch the application.
2. Click **Start** to begin measuring time.
3. Click **Pause** to temporarily stop the timer.
4. Click **Lap** to save the current elapsed time.
5. Click **Reset** to clear the stopwatch and all recorded laps.

---

## 📁 Project Components

### StopwatchApplication.java

Main Spring Boot application used to start the project.

### WebController.java

Handles HTTP requests and serves the web interface.

### StopwatchService.java

Implements the stopwatch business logic and manages lap records.

### LapRecord.java

Represents the data model for storing individual lap times.

### index.html

Defines the structure of the user interface.

### style.css

Provides styling, layout, animations, and responsive design.

### stopwatch.js

Implements stopwatch timing logic.

### ui.js

Handles user interface updates and interactions.

### app.js

Initializes frontend components and coordinates application behavior.

---

## 🎯 Learning Outcomes

This project helped strengthen knowledge of:

* Spring Boot MVC Architecture
* Java Backend Development
* HTML5, CSS3, and JavaScript
* DOM Manipulation
* Event Handling
* JavaScript Timing Functions
* Frontend and Backend Integration
* Maven Project Structure
* Responsive Web Design
* Clean Code Organization

---

## 🔮 Future Enhancements

* 🌙 Dark Mode
* 💾 Save Lap History
* 📤 Export Lap Records
* 🔔 Sound Notifications
* 📊 Stopwatch Statistics
* ⌨️ Keyboard Shortcuts

---

## 📸 Screenshots

Add screenshots of the application here.

```text
screenshots/
├── home.png
├── running.png
└── lap-records.png
```

---

## 👨‍💻 Author

**Sachin Kumar Chaurasiya**

GitHub: https://github.com/your-username

---

## 📄 License

This project was created for educational purposes as part of the **SkillCraft Technology Web Development Internship**.

---

⭐ **If you found this project useful, consider giving it a star on GitHub!**
