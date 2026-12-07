export default defineEventHandler(async (event) => {
  try {
    const query = getQuery(event)

    const date = query.date || new Date("2026-11-30")
    const [game] = await sql`select id, theme, date from games where date=${date}`
  
    const viewVideos = await sql
    `select v.youtube_id, v.title, v.view_count from videos v
    join view_videos vv on v.id = vv.video_id
    where vv.game_id = ${game?.id}
    `
  
    const likeVideos = await sql
    `select v.youtube_id, v.title, v.like_count from videos v
    join like_videos lv on v.id = lv.video_id
    where lv.game_id = ${game?.id}
    `
    const commentVideos = await sql
    `select v.youtube_id, v.title, v.comment_count from videos v
    join comment_videos cv on v.id = cv.video_id
    where cv.game_id = ${game?.id}
    `
  
    const data = {
      theme: game?.theme,
      date: game?.date,
      viewCount: viewVideos,
      likeCount: likeVideos,
      commentCount: commentVideos
    }

    return {
      success: true,
      message: "OK",
      data: data,
    };

  } catch (error) {
    return {
      success: false,
      message: "Failed to get videos",
      data: error
    }
  }
});