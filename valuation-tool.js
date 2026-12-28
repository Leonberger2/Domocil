document.addEventListener('DOMContentLoaded',()=>{
  const valuationForm=document.querySelector('#valuation-form');
  if(!valuationForm)return;
  const steps=[...valuationForm.querySelectorAll('.form-step')];
  const progressItems=[...valuationForm.querySelectorAll('.progress-item')];
  const progressFill=valuationForm.querySelector('.progress-fill');
  const backButton=valuationForm.querySelector('[data-back]');
  const nextButton=valuationForm.querySelector('[data-next]');
  const submitButton=valuationForm.querySelector('[data-submit]');
  let currentStep=0;
  const showStep=index=>{currentStep=index;steps.forEach((step,stepIndex)=>step.classList.toggle('active',stepIndex===index));progressItems.forEach((item,itemIndex)=>{item.classList.toggle('active',itemIndex===index);item.classList.toggle('complete',itemIndex<index);item.querySelector('.progress-dot').textContent=itemIndex<index?'✓':String(itemIndex+1)});progressFill.style.width=`${index*25}%`;backButton.hidden=index===0;nextButton.hidden=index===steps.length-1;submitButton.hidden=index!==steps.length-1};
  const validateStep=()=>{const fields=[...steps[currentStep].querySelectorAll('input,select')];for(const field of fields){if(!field.checkValidity()){field.reportValidity();return false}}return true};
  nextButton.addEventListener('click',()=>{if(validateStep())showStep(Math.min(currentStep+1,steps.length-1))});
  backButton.addEventListener('click',()=>showStep(Math.max(currentStep-1,0)));
  valuationForm.addEventListener('submit',event=>{if(!validateStep())event.preventDefault()});
  showStep(0);
});
