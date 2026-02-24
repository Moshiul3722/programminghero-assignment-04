const buttons = document.querySelectorAll('.filter-buttons button');
const jobs = document.querySelectorAll('.job')
const totalElements = document.querySelectorAll('.total');
const interviewCountElement = document.querySelector('.interviewCount')
const rejectedCountElement = document.querySelector('.rejectedCount')

function updateTotalCount(count) {
    totalElements.forEach(element => {
        element.innerHTML = count;
    });
}

// count total jobs
updateTotalCount(jobs.length);

// update all counts
function updateAllCounts(){
    const totalJobs = document.querySelectorAll('.job:not(.removed)').length;
    const interviewJobs = document.querySelectorAll('.job[data-category="interview"]:not(.removed)').length;
    const rejectedJobs = document.querySelectorAll('.job[data-category="rejected"]:not(.removed)').length;

    totalElements.forEach(element=>{
        element.textContent = totalJobs;
    });

    if(interviewCountElement){
        interviewCountElement.textContent = interviewJobs;
    }

    if(rejectedCountElement){
        rejectedCountElement.textContent = rejectedJobs;
    }
}

buttons.forEach(button=>{
    button.addEventListener('click',()=>{
        buttons.forEach(btn=>btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.getAttribute('data-category');
        let visibleCount = 0;

        jobs.forEach(job => {
            if(category==='all'|| job.getAttribute('data-category')===category)
                {
                    job.classList.remove('hidden')
                    visibleCount++;

                }else{
                    job.classList.add('hidden')
                }
        });
        updateTotalCount(visibleCount);

    })
})

// for delete the job
document.querySelectorAll('.remove').forEach(deleteJob=>{
   deleteJob.addEventListener('click',(event)=>{
    event.preventDefault();
    if (confirm('Are you sure you want to delete this job?')){
        const job = event.target.closest('.job') || this.closest('.job');
        if(job){
            job.classList.add('hidden', 'removed');

            const remainingJobs = document.querySelectorAll('.job:not(.removed)');

            const allJobsContainer = document.querySelector('.all-jobs');

            if(remainingJobs.length===0){
                showEmptyState(allJobsContainer);
            }else{
                const activeButton = document.querySelector('.filter-buttons button.active');

                const category = activeButton ? activeButton.getAttribute('data-category'):'all';

                let visibleCount = 0;

                document.querySelectorAll('.job:not(.removed)').forEach(job=>{
                    if(category==='all'||job.getAttribute('data-category')===category){
                        visibleCount++;
                    }
                })
                updateTotalCount(visibleCount);
            }
        }
    }
   })
})

// Function to show empty state
function showEmptyState(container) {
    container.innerHTML = '';
    const emptyStateHTML = `
        <div class="empty-state flex flex-col items-center justify-center py-12">
            <img src="./jobs.png" alt="No jobs available" class="w-25 h-25 object-contain mb-4" />
            <h3 class="text-xl font-semibold text-gray-600 mb-2">No Jobs Available</h3>
            <p class="text-gray-500">All jobs have been removed. Add new jobs to get started.</p>
        </div>
    `;
    
    container.innerHTML = emptyStateHTML;
    
    // Update all counts to zero
    updateTotalCount(0);
}


// Update job status button
function updateJobStatusButton(jobElement, status) {
    const statusButton = jobElement.querySelector('.jobStatus .btn-status');
    if (!statusButton) return;
    
    // Remove existing classes
    statusButton.classList = 'btn-status btn btn-soft uppercase';
    
    if (status === 'interview') {
        statusButton.textContent = 'Interview';
        statusButton.classList.remove('btn-soft');
        statusButton.classList.add('btn-success');
        jobElement.dataset.category = 'interview';
    } else if (status === 'rejected') {
        statusButton.classList.remove('btn-soft');
        statusButton.textContent = 'Rejected';
        statusButton.classList.add('btn-secondary');
        jobElement.dataset.category = 'rejected';
    }
}

// Interview button click event
document.querySelectorAll('.btn-interview').forEach(interviewBtn => {
    interviewBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        
        const jobElement = this.closest('.job');
        if (!jobElement) return;
        
        jobElement.dataset.category = 'interview';
        
        updateJobStatusButton(jobElement, 'interview');
        
        updateAllCounts();
    });
});

// Rejected button click event
document.querySelectorAll('.btn-action').forEach(rejectedBtn => {
    rejectedBtn.addEventListener('click', function(event) {
        event.stopPropagation();
        
        const jobElement = this.closest('.job');
        if (!jobElement) return;
        
        jobElement.dataset.category = 'rejected';
        
        updateJobStatusButton(jobElement, 'rejected');
        
        updateAllCounts();
    });
});