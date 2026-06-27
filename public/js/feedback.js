function submitFeedback(){

    const name = document.querySelector("input").value;
    const rating = document.querySelector("select").value;
    const message = document.querySelector("textarea").value;

    fetch("/api/feedback", {
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            name,
            rating,
            message
        })
    })
    .then(res => res.json())
    .then(data => {

        console.log(data);

        if(data.success){
            alert("Feedback submitted successfully!");
        }
        else{
            alert("Database Error: " + data.error);
        }

    })
    .catch(err => {

        console.log(err);
        alert("Request Failed");

    });

}