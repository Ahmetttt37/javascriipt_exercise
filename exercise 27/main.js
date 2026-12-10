function fachuserdata(){
    return new Promise((resolve, reject) =>{
        setTimeout(()  => {
            let score = 20
            if(score >= 50){
                resolve("Ahmed pass exam")
            } else {
                reject("Ahmed fail exam")
            }
        }, 2000)
    })
}

fachuserdata()
.then(massege => console.log("massege data:", massege))
.catch(error => console.error("error:", error))