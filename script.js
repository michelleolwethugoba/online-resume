const apiUrl = "https://6gsapue2h9.execute-api.us-east-1.amazonaws.com/prod/";

fetch(apiUrl)
  .then(response => response.json())
  .then(data => {
    document.getElementById('visitor-count').textContent = data.count;
  })
  .catch(error => {
    console.error('Error fetching visitor count:', error);
    document.getElementById('visitor-count').textContent = 'Error';
  });