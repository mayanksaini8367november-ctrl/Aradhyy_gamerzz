document.addEventListener('DOMContentLoaded', async () => {

    console.log("Aradhyy_Gamerzz Hub initialized successfully.");

    const CHANNEL_ID = "UCKPZfPWaOHXidvLjE0pcQ4w";

    // Replace with your YouTube API key
    const API_KEY = "AIzaSyCJ9QvHLxabb25qaZJcoNxsoYkFkt8pEfk";

    async function updateYouTubeStats() {

        try {

            const response = await fetch(
                `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}&key=${API_KEY}`
            );

            const data = await response.json();

            if (!data.items || data.items.length === 0) {
                console.error("Channel not found.");
                return;
            }

            const stats = data.items[0].statistics;

            const subscribers = Number(stats.subscriberCount).toLocaleString();
            const views = Number(stats.viewCount).toLocaleString();
            const videos = Number(stats.videoCount).toLocaleString();

            // Home page counter
            const heroSubCounter = document.getElementById('hero-sub-counter');
            if (heroSubCounter) {
                heroSubCounter.textContent = subscribers;
            }

            // Analytics page counters
            const subCounter = document.getElementById('sub-counter');
            if (subCounter) {
                subCounter.textContent = subscribers;
            }

            const viewsCounter = document.getElementById('views-counter');
            if (viewsCounter) {
                viewsCounter.textContent = views;
            }

            const videosCounter = document.getElementById('videos-counter');
            if (videosCounter) {
                videosCounter.textContent = videos;
            }

        } catch (error) {
            console.error("YouTube API Error:", error);

            const ids = [
                "hero-sub-counter",
                "sub-counter",
                "views-counter",
                "videos-counter"
            ];

            ids.forEach(id => {
                const element = document.getElementById(id);
                if (element) {
                    element.textContent = "Unavailable";
                }
            });
        }
    }

    // Load immediately
    updateYouTubeStats();

    // Refresh every 5 minutes
    setInterval(updateYouTubeStats, 300000);

    // Subscriber Growth Chart
const chartCanvas = document.getElementById('subscriberChart');

if (chartCanvas) {

    new Chart(chartCanvas, {
        type: 'line',
        data: {
            labels: [
                'Jan',
                'Feb',
                'Mar',
                'Apr',
                'May',
                'Jun'
            ],
            datasets: [{
                label: 'Subscribers',
                data: [
                    900,
                    980,
                    1030,
                    1080,
                    1140,
                    1190
                ],
                borderColor: '#00d2ff',
                backgroundColor: 'rgba(0,210,255,0.15)',
                borderWidth: 3,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: '#ffffff'
                    }
                },
                y: {
                    ticks: {
                        color: '#ffffff'
                    }
                }
            }
        }
    });

}
});