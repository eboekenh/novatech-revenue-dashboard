# NovaTech Revenue Intelligence

An interactive dashboard that brings marketing, sales and customer support data together for one revenue team.

**Live demo:** [eboekenh.github.io/novatech-revenue-dashboard](https://eboekenh.github.io/novatech-revenue-dashboard/)

![Interactive web version, marketing view](docs/screenshots/marketing.png)

> **Timeline:** The original project was built in Amazon QuickSight in September 2026. The interactive web version was added in December 2026, so that the result can be explored without an AWS account.
>
> **Background:** One of my projects in a Udacity Nanodegree, funded by a merit scholarship that I earned through the AWS AI Practitioner Challenge in 2026.

## The problem

NovaTech is a fictional software company. Every Monday, the team of Sarah Chen, VP of Revenue, copied numbers from three tools into a slide deck. Half of the meeting was over before the numbers were ready, and the important questions stayed open:

- Which campaigns lead to closed deals?
- Which valuable customers are unhappy right now?

## What it does

- Three views: marketing, sales and customer health
- Filters by company size, industry and account that apply to all three views
- Click a bar to filter, or an account name to follow that account from lead to deal to support ticket
- Six business questions, answered directly from the data
- German interface, light and dark mode, works on a phone

## What the data shows

| Finding | Recommendation |
| --- | --- |
| Partner Referral brings 60 % of the attributed revenue | Protect the partner channel, expand Direct Mail with care: it converts best, but on only 149 leads |
| All six campaigns cost more than the revenue attributed to them | Check the attribution model first, then the spending |
| 13 of 85 accounts combine many tickets, negative feedback and a high deal value | Contact these customers before their renewal |
| Critical tickets are solved only 2.8 hours faster than low priority ones | Review the target times for critical tickets |

## Decisions and lessons

**Why this stack:** The original uses Amazon QuickSight for the dashboards and Amazon Q for questions in natural language, as the project asked for. The web version is one HTML file with plain JavaScript. It has no build step and runs in any browser. A framework would have been the alternative, but three views did not need one.

**What was difficult:** An account has many leads, deals and tickets. Joining the rows directly multiplies them and makes totals wrong. For the list of accounts at risk, the numbers are added up per account first and connected afterwards.

The campaign ROI also looked excellent at first, because it was calculated with the average spend. The spend belongs to each lead, so it has to be summed. The corrected ROI is negative for every campaign.

**A decision with a cost:** The web version answers six prepared questions instead of free text. The answers are always the same and can be checked, but it does not replace Amazon Q.

**What I would do differently:** The original dashboard shows that deals close faster over time. The data contains closed deals only, so recent months look shorter than they are. The web version says so next to the chart. I would check this before writing a finding.

## Checking the AI answers

I asked Amazon Q five business questions and compared the answers with the dashboard. Three matched and two matched in part. The details are in the [Amazon Q check](docs/original/amazon-q-check.md).

## The original project

- Dashboards as PDF: [marketing funnel](docs/original/marketing-funnel.pdf), [sales pipeline](docs/original/sales-pipeline.pdf), [customer health](docs/original/customer-health.pdf)
- [Executive report](docs/original/executive-report.pdf) for the VP of Revenue

It is one of my projects in the Udacity Nanodegree "Future AWS Agentic AI Business Professional". I earned a merit scholarship for this program (AWS AI & ML Scholars) through the AWS AI Practitioner Challenge.

| Date | Step |
| --- | --- |
| July 2026 | Merit scholarship awarded after the AWS AI Practitioner Challenge |
| September 2026 | NovaTech project built in Amazon QuickSight |
| November 2026 | Nanodegree completed |
| December 2026 | Interactive web version added |

## Limits

- All companies, people and numbers are fictional.
- The page is a snapshot. It is not connected to a live system.
- Nobody at a real company has tested it yet.

## Run it

Open `index.html` in a browser. The tests need Node.js 20 or newer and no packages:

```bash
node --test
```

They recalculate the main figures from the data in the page and compare them with the original project.

## Structure

- `index.html`: the whole web version, including the data columns it uses
- `tests/figures.test.mjs`: checks of the figures
- `docs/original/`: results of the QuickSight project

## License

Free for personal use, see [LICENSE](LICENSE). The sample data comes from the Udacity course and is not covered by this license.

The web version was built with the help of AI tools.
