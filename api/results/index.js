const axios = require('axios')
const cheerio = require('cheerio')

const scrapeURL = 'https://www.cisa.gov/uscert/ncas/current-activity'

module.exports = async function (context, req) {
    try {
        const response = await axios.get(scrapeURL)
        const $ = cheerio.load(response.data)
        const latestVulns = []

        $('.views-row').each(function () {
            const title = $(this).find('.entry-title').text().trim()
            const date = $(this).find('.entry-date').text().trim()
            const desc = $(this).find('.field-content').find('p').text().trim()
            const link = $(this).find('.field-content').find('a').attr('href')

            if (title) {
                latestVulns.push({ title, date, desc, link })
            }
        })

        context.res = {
            status: 200,
            headers: {
                'Content-Type': 'application/json',
                'Cache-Control': 'public, max-age=300'
            },
            body: latestVulns
        }
    } catch (error) {
        context.log.error('Failed to scrape CISA current activity', error)
        context.res = {
            status: 502,
            headers: { 'Content-Type': 'application/json' },
            body: { error: 'Failed to load CISA current activity' }
        }
    }
}
