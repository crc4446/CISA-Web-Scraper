

const feedVulns = document.querySelector('.card');


fetch('/api/results')
    .then(response => {
        if (!response.ok) {
            throw new Error(`Unable to load CISA alerts (${response.status})`)
        }
        return response.json()
    })
    .then(data => {
        data.forEach(vulnerability => {
            const vulnTitle = `<h2>` + vulnerability.title + `</h2>`
            const vulnDate = `<h3>` + vulnerability.date + `</h3>`
            const vulnDesc = `<p>` + vulnerability.desc + `</p>`
            const vulnLink = `<a href="` + vulnerability.link + `" target = "_blank">Learn more ></a>`


            feedVulns.insertAdjacentHTML("beforeend", vulnTitle + vulnDate + vulnDesc + vulnLink)

        })
    }).catch(err => console.log(err))
