const inquiryForm=document.querySelector('#inquiry-form');
inquiryForm.addEventListener('submit',event=>{
  event.preventDefault();
  if(!inquiryForm.reportValidity())return;
  document.querySelector('#form-feedback').textContent='Thank you. Your inquiry details are ready.';
});
