async function fetchDataAsync() {
    try {
        let result = await new Promise((resolve, reject) => {

            setTimeout(() => {
                let score = 40;

                if (score >= 50) {
                    resolve("Ahmed pass exam");
                } else {
                    reject("Ahmed fail exam");
                }

            }, 1000);

        });

        console.log(result);

    } catch (error) {
        console.error("Error occurred:", error);
    }
}

fetchDataAsync();