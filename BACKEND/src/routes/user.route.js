import express from 'express'
import{ protectRoute} from "../middleware/auth.middleware.js"
import { acceptFriendRequest, getFriendRequests, getMyfriends, getOutgoingFriendReqs, getRecommendUsers, sendFriendRequest } from '../controller/user.controller.js'

const router = express.Router()

// apply auth middelware to all routes
router.use(protectRoute)

router.get("/", getRecommendUsers)
router.get("/friends", getMyfriends )

router.post("/friend-request/:id", sendFriendRequest )
router.put("/friend-request/:id/accept", acceptFriendRequest )



router.get("/friend-requests", getFriendRequests )
router.get("/outgoing-friend-requests", getOutgoingFriendReqs )

export default router;