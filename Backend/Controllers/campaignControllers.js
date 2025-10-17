const campaignData=require('../Models/campaign')
module.exports.getCampaigns=async(req,res)=>{
    try {
        const data= await campaignData.find()
        res.status(200).send({message:'successfull',data:data})
        
    } catch (error) {
        res.status(500).send({message:'Campaigns are not found'})
    }
}
module.exports.postCampaigns=async(req,res)=>{
    try {
        const newCamp=await new campaignData(req.body)
        const saveCamp=await newCamp.save()
        res.status(201).send({message:'posted successfully',updated_camp:saveCamp})
    } catch (error) {
        res.status(500).send({message:'Campaigns are not Post'})
    }
}
