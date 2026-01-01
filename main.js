// Simple UI helpers: nav active and contact form handling
document.addEventListener('DOMContentLoaded', function(){
  // Highlight active nav link
  try{
    var links = document.querySelectorAll('nav a');
    links.forEach(function(a){
      if(a.getAttribute('href') === location.pathname.split('/').pop() || (a.getAttribute('href') === 'index.html' && location.pathname.endsWith('/'))){
        a.style.textDecoration = 'underline';
      }
    });
  }catch(e){}

  var form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', function(ev){
      ev.preventDefault();
      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var message = document.getElementById('message').value.trim();
      if(!name || !email || !message){
        alert('Please complete all fields.');
        return;
      }
      var subject = encodeURIComponent('Contact from ' + name);
      var body = encodeURIComponent(message + '\n\nFrom: ' + name + ' <' + email + '>');
      window.location.href = 'mailto:you@example.com?subject=' + subject + '&body=' + body;
    });
  }
});
