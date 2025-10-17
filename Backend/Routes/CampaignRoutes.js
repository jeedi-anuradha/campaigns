const { getCampaigns, postCampaigns } = require('../Controllers/campaignControllers')

const router=require('express').Router()

router.get('/campaigns',getCampaigns)
router.post('/campaigns',postCampaigns)

module.exports=router