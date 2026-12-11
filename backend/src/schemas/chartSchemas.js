const {accountIdOrAll,isMonth} = require('./helper')
const {z} =require('zod')
const ERROR_MONTH = { error: "Date must look like 2026-11-14" }

const chartQuery = z.object({
    account_id:accountIdOrAll,
    month:z.string(ERROR_MONTH).refine(isMonth,ERROR_MONTH)
})

module.exports = {chartQuery}