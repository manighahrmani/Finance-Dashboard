import Chart from 'chart.js/auto';

const setupChart = async () => {
  try {
    const response = await fetch('/data.csv');
    const dataText = await response.text();

    const rows = dataText.trim().split('\n').slice(1); // Remove header
    const labels = [];
    const values = [];

    rows.forEach(row => {
      const [month, spending] = row.split(',');
      if (month && spending) {
        labels.push(month.trim());
        values.push(parseFloat(spending.trim()));
      }
    });

    const ctx = document.getElementById('financeChart').getContext('2d');
    
    new Chart(ctx, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Monthly Spending ($)',
          data: values,
          backgroundColor: 'rgba(100, 108, 255, 0.6)',
          borderColor: 'rgba(100, 108, 255, 1)',
          borderWidth: 1,
          borderRadius: 4,
          hoverBackgroundColor: 'rgba(100, 108, 255, 0.8)'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: '#e0e0e0',
              font: {
                family: 'Inter'
              }
            }
          },
          tooltip: {
            backgroundColor: '#333',
            titleColor: '#fff',
            bodyColor: '#e0e0e0',
            borderColor: '#555',
            borderWidth: 1
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: {
              color: '#333'
            },
            ticks: {
              color: '#aaa',
              font: {
                family: 'Inter'
              }
            }
          },
          x: {
            grid: {
              display: false
            },
            ticks: {
              color: '#aaa',
              font: {
                family: 'Inter'
              }
            }
          }
        }
      }
    });

  } catch (error) {
    console.error('Error loading or parsing data:', error);
  }
};

setupChart();
