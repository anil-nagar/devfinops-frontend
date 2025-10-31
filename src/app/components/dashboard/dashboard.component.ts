import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  dailySalesChartData = {
    labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
    datasets: [{ data: [10, 15, 12, 8, 25, 18, 30], label: 'Daily Sales', fill: false, borderColor: '#4caf50', tension: 0.4 }]
  };
  
  emailChartData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [{ data: [220, 300, 280, 320, 350, 370, 400, 380, 360, 400, 430, 450], label: 'Email Subs', backgroundColor: '#ff9800' }]
  };
  
  tasksChartData = {
    labels: ['12am', '3am', '6am', '9am', '12pm', '3pm', '6pm', '9pm'],
    datasets: [{ data: [40, 50, 45, 60, 55, 70, 65, 80], label: 'Completed Tasks', fill: false, borderColor: '#f44336', tension: 0.3 }]
  };
  
  chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index', intersect: false }
    },
    interaction: { mode: 'nearest', axis: 'x', intersect: false }
  };
}
