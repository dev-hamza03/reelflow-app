const reels = [
    {
        username: "hamza_codes",
        likeCount: 1240,
        isLiked: false,
        commentCount: 82,
        caption: "Coding vibes today 💻🔥",
        video: "./assets/videos/reel-1.mp4",
        userProfile: "https://i.pravatar.cc/150?img=1",
        shareCount: 15,
        isFollowed: false
    },
    {
        username: "webdev_journey",
        likeCount: 2330,
        isLiked: true,
        commentCount: 121,
        caption: "Frontend magic with JS ✨",
        video: "./assets/videos/reel-2.mp4",
        userProfile: "https://i.pravatar.cc/150?img=2",
        shareCount: 41,
        isFollowed: true
    },
    {
        username: "designwithme",
        likeCount: 890,
        isLiked: false,
        commentCount: 44,
        caption: "UI upgrade in 30 seconds 🎨",
        video: "./assets/videos/reel-3.mp4",
        userProfile: "https://i.pravatar.cc/150?img=3",
        shareCount: 12,
        isFollowed: false
    },
    {
        username: "tech_creator",
        likeCount: 5400,
        isLiked: true,
        commentCount: 312,
        caption: "This setup is crazy 🤯🔥",
        video: "./assets/videos/reel-4.mp4",
        userProfile: "https://i.pravatar.cc/150?img=4",
        shareCount: 96,
        isFollowed: true
    },
    {
        username: "travel_frame",
        likeCount: 3000,
        isLiked: false,
        commentCount: 150,
        caption: "Mountains or beaches? 🌄🌊",
        video: "./assets/videos/reel-5.mp4",
        userProfile: "https://i.pravatar.cc/150?img=5",
        shareCount: 55,
        isFollowed: false
    },
    {
        username: "fitness_life",
        likeCount: 7700,
        isLiked: true,
        commentCount: 450,
        caption: "Day 50 of the grind 💪",
        video: "./assets/videos/reel-6.mp4",
        userProfile: "https://i.pravatar.cc/150?img=6",
        shareCount: 120,
        isFollowed: true
    },
    {
        username: "foodiegallery",
        likeCount: 1800,
        isLiked: false,
        commentCount: 90,
        caption: "This dessert is insane 😍🍰",
        video: "./assets/videos/reel-7.mp4",
        userProfile: "https://i.pravatar.cc/150?img=7",
        shareCount: 23,
        isFollowed: false
    },
    {
        username: "street_shots",
        likeCount: 2590,
        isLiked: true,
        commentCount: 130,
        caption: "City vibes 🌆✨",
        video: "./assets/videos/reel-8.mp4",
        userProfile: "https://i.pravatar.cc/150?img=8",
        shareCount: 48,
        isFollowed: true
    },
    {
        username: "music_vibes",
        likeCount: 4700,
        isLiked: false,
        commentCount: 200,
        caption: "Feel the beat 🎵🔥",
        video: "./assets/videos/reel-9.mp4",
        userProfile: "https://i.pravatar.cc/150?img=9",
        shareCount: 76,
        isFollowed: false
    },
    {
        username: "dailyquotes",
        likeCount: 3200,
        isLiked: false,
        commentCount: 144,
        caption: "One small step each day ✨",
        video: "./assets/videos/reel-10.mp4",
        userProfile: "https://i.pravatar.cc/150?img=10",
        shareCount: 30,
        isFollowed: false
    }
];

let allReels = document.querySelector(".all-reels");


function adddata() {

    let sum = ""

    reels.forEach((elem, idx) => {
        sum += `  <div class="reel">
                 <video autoplay loop muted src="${elem.video}"></video>

                    <div class="bottom">
                        <div class="user">
                            <img src="${elem.userProfile}" alt="">
                            <h4>${elem.username}</h4>
                            <button id=${idx} class="follow" >${elem.isFollowed ? "Unfollow" : "Follow"}</button>
                        </div>
                        <h3>${elem.caption}</h3>
                    </div>

                    <div class="right">
                       <div id = ${idx} class="like">
                        <h4 class="like-icon icon" >${elem.isLiked ? '<i class=" love ri-heart-3-fill"></i>' : '<i class="ri-heart-3-line"></i>'}</h4>
                        <h6>${elem.likeCount}</h6>
                       </div>

                       <div class="comment">
                        <h4 class="comment-icon icon" ><i class="ri-chat-3-line"></i></h4>
                        <h6>${elem.commentCount}</h6>
                       </div>

                       <div class="share">
                        <h4 class="share-icon icon" ><i class="ri-share-forward-line"></i></h4>
                        <h6>${elem.shareCount}</h6>
                       </div>

                       <div class="menu">
                        <h4 class="share-icon icon" ><i class="ri-more-2-fill"></i></h4>
                       </div>
                    </div>
                    </div>
                    `
    });



    allReels.innerHTML = sum;

}

adddata();



allReels.addEventListener("click", (dets) => {

    if(dets.target.className == "like") {

        if(!reels[dets.target.id].isLiked) {
            reels[dets.target.id].likeCount++;
            reels[dets.target.id].isLiked = true;
        }

        else {
            reels[dets.target.id].likeCount--;
            reels[dets.target.id].isLiked = false;
        }

        adddata();

    }

    if (dets.target.className == "follow") {
           if(!reels[dets.target.id].isFollowed) {
            reels[dets.target.id].isFollowed = true;
        }

        else {
            reels[dets.target.id].isFollowed = false;
        }

        adddata();
    }
    

   


});