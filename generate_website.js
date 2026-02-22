// generate_website.js
const fs = require('fs');

const talksData = [
  {
    title: "The Future of Web Components",
    speakers: ["Alice Smith"],
    category: ["Web Development", "Frontend"],
    description: "An in-depth look at the current state and future prospects of Web Components for building reusable UI.",
  },
  {
    title: "Scaling Microservices with Kubernetes",
    speakers: ["Bob Johnson", "Charlie Brown"],
    category: ["Cloud", "DevOps"],
    description: "Best practices and common pitfalls when deploying and managing microservices on Kubernetes.",
  },
  {
    title: "Introduction to Machine Learning with TensorFlow.js",
    speakers: ["Diana Miller"],
    category: ["AI/ML", "Frontend"],
    description: "Get started with client-side machine learning directly in your browser using TensorFlow.js.",
  },
  {
    title: "Advanced Node.js Performance Tuning",
    speakers: ["Eve Davis"],
    category: ["Backend", "Node.js"],
    description: "Deep dive into optimizing Node.js applications for maximum performance and scalability.",
  },
  {
    title: "Secure API Design Principles",
    speakers: ["Frank White", "Grace Green"],
    category: ["Security", "Backend"],
    description: "Exploring essential principles for designing secure and robust APIs in any environment.",
  },
  {
    title: "Serverless Architectures with AWS Lambda",
    speakers: ["Henry Black"],
    category: ["Cloud", "DevOps", "Backend"],
    description: "Building highly scalable and cost-effective applications using AWS Lambda and other serverless services.",
  },
];

const generateHtmlContent = (talks) => {
  // Use careful string concatenation for the entire HTML content
  // This avoids issues with nested template literals and parsing conflicts.
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tech Event Schedule</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f4f7f6;
            color: #333;
            line-height: 1.6;
        }
        .container {
            max-width: 900px;
            margin: 20px auto;
            background-color: #ffffff;
            padding: 30px;
            border-radius: 12px;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
        }
        h1 {
            color: #2c3e50;
            text-align: center;
            margin-bottom: 30px;
            font-size: 2.5em;
        }
        .search-container {
            margin-bottom: 30px;
            text-align: center;
        }
        #category-search {
            width: 100%;
            max-width: 400px;
            padding: 12px 18px;
            border: 1px solid #ddd;
            border-radius: 25px;
            font-size: 1em;
            box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05);
            transition: border-color 0.3s ease;
        }
        #category-search:focus {
            border-color: #007bff;
            outline: none;
        }
        .schedule {
            display: grid;
            gap: 25px;
        }
        .talk-card {
            background-color: #fdfdfd;
            border: 1px solid #e0e0e0;
            border-left: 5px solid #007bff;
            padding: 20px 25px;
            border-radius: 8px;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.04);
            transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
        }
        .talk-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);
        }
        .talk-time {
            font-size: 0.9em;
            color: #6c757d;
            margin-bottom: 8px;
            font-weight: 600;
        }
        .talk-title {
            color: #007bff;
            font-size: 1.6em;
            margin-top: 0;
            margin-bottom: 10px;
        }
        .talk-speakers {
            font-size: 1em;
            color: #555;
            margin-bottom: 12px;
        }
        .talk-category-container {
            margin-bottom: 15px;
        }
        .talk-category {
            display: inline-block;
            background-color: #e9f5ff;
            color: #007bff;
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 0.8em;
            margin-right: 8px;
            margin-bottom: 5px;
            font-weight: 500;
        }
        .talk-description {
            font-size: 0.95em;
            color: #444;
        }
        .lunch-break {
            background-color: #fff3cd;
            border: 1px solid #ffeeba;
            border-left: 5px solid #ffc107;
            padding: 20px 25px;
            border-radius: 8px;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.04);
            text-align: center;
            font-size: 1.5em;
            font-weight: bold;
            color: #856404;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
        }
        .lunch-time {
          font-size: 0.8em;
          font-weight: normal;
          margin-top: 5px;
        }
        .no-results {
            text-align: center;
            font-size: 1.2em;
            color: #6c757d;
            padding: 40px 0;
        }
        @media (max-width: 600px) {
            body {
                padding: 10px;
            }
            .container {
                padding: 20px;
            }
            h1 {
                font-size: 2em;
            }
            .talk-title {
                font-size: 1.4em;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Tech Event Schedule</h1>

        <div class="search-container">
            <input type="text" id="category-search" placeholder="Search by category...">
        </div>

        <div id="schedule" class="schedule">
            <!-- Talks will be rendered here by JavaScript -->
        </div>
    </div>

    <script>
        const allTalksData = ${JSON.stringify(talks)};

        function formatTime(date) {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        }

        function generateSchedule() {
            let currentTime = new Date();
            currentTime.setHours(10, 0, 0, 0); // Event starts at 10:00 AM

            const scheduledItems = []; // This will hold talks and lunch in order

            let originalTalkIndex = 0; // To keep track of original talks for lunch insertion

            while (originalTalkIndex < allTalksData.length) {
                // Insert lunch break after the second original talk
                if (originalTalkIndex === 2) {
                    const lunchStartTime = new Date(currentTime);
                    const lunchEndTime = new Date(lunchStartTime);
                    lunchEndTime.setHours(lunchStartTime.getHours() + 1); // 1-hour lunch

                    scheduledItems.push({
                        type: 'lunch',
                        startTime: lunchStartTime,
                        endTime: lunchEndTime,
                    });
                    currentTime = new Date(lunchEndTime); // Move time past lunch
                    currentTime.setMinutes(currentTime.getMinutes() + 10); // Add 10 min transition after lunch
                }

                // Process current talk
                const talk = allTalksData[originalTalkIndex];
                talk.startTime = new Date(currentTime);
                currentTime.setHours(currentTime.getHours() + 1); // 1-hour talk
                talk.endTime = new Date(currentTime);
                scheduledItems.push(talk);

                // Add 10 minutes transition for the next item (talk or lunch)
                // This condition applies if it's not the very last *original* talk
                // and also handles the transition after the talk just before lunch.
                if (originalTalkIndex < allTalksData.length - 1 || (originalTalkIndex === 1 && scheduledItems.some(item => item.type === 'lunch'))) {
                    currentTime.setMinutes(currentTime.getMinutes() + 10);
                }

                originalTalkIndex++;
            }

            // Replace original allTalksData with the fully scheduled items
            allTalksData.length = 0; // Clear original array
            allTalksData.push(...scheduledItems); // Populate with modified data
        }

        function renderSchedule(filteredTalks) {
            const scheduleDiv = document.getElementById('schedule');
            scheduleDiv.innerHTML = ''; // Clear previous content

            if (filteredTalks.length === 0) {
                scheduleDiv.innerHTML = '<div class="no-results">No talks found matching your criteria.</div>';
                return;
            }

            filteredTalks.forEach(talk => {
                if (talk.type === 'lunch') {
                    const lunchElement = document.createElement('div');
                    lunchElement.className = 'lunch-break';
                    lunchElement.innerHTML = '<div>Lunch Break</div>' +
                                             '<div class="lunch-time">' + formatTime(talk.startTime) + ' - ' + formatTime(talk.endTime) + '</div>';
                    scheduleDiv.appendChild(lunchElement);
                } else {
                    const talkCard = document.createElement('div');
                    talkCard.className = 'talk-card';
                    talkCard.innerHTML = '<div class="talk-time">' + formatTime(talk.startTime) + ' - ' + formatTime(talk.endTime) + '</div>' +
                                         '<h2 class="talk-title">' + talk.title + '</h2>' +
                                         '<div class="talk-speakers">Speakers: ' + talk.speakers.join(', ') + '</div>' +
                                         '<div class="talk-category-container">' +
                                             (talk.category ? talk.category.map(cat => '<span class="talk-category">' + cat + '</span>').join('') : '') +
                                         '</div>' +
                                         '<p class="talk-description">' + talk.description + '</p>';
                    scheduleDiv.appendChild(talkCard);
                }
            });
        }

        document.addEventListener('DOMContentLoaded', () => {
            generateSchedule();
            renderSchedule(allTalksData);

            const searchInput = document.getElementById('category-search');
            searchInput.addEventListener('input', (event) => {
                const searchTerm = event.target.value.toLowerCase();
                const filteredTalks = allTalksData.filter(talk => {
                    if (talk.type === 'lunch') return true; // Always show lunch
                    return talk.category && talk.category.some(cat => cat.toLowerCase().includes(searchTerm));
                });
                renderSchedule(filteredTalks);
            });
        });
    </script>
</body>
</html>