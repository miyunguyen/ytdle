<script setup lang="ts">
import '~/assets/css/main.css'

let videoMap: Record<string, any> = {};

function saveVideos() {
  localStorage.setItem("videos", JSON.stringify(videoMap))
}

function initGame() {
  videoMapState.value = videoMap
  currentVideos.value = videoMap[mode.value]
  currentStat.value = currentVideos.value?.videos[current.value]?.view_count ?? 0
  nextStat.value = currentVideos.value?.videos[next.value]?.view_count ?? 0
  isReady.value = true
}

const { data: response, execute } = await useFetch('/api/games', {
  immediate: false,
  server: false
})

onMounted(async () => {
  const localVideos = localStorage.getItem("videos")

  if (localVideos) {
    videoMap = JSON.parse(localVideos)
  } else {
    await execute()
    const game = response.value?.data ?? {
      theme: '',
      date: null,
      viewCount: [],
      likeCount: [],
      commentCount: []
    };

    videoMap = {
      viewCount: { status: false, videos: game?.viewCount },
      likeCount: { status: false, videos: game?.likeCount },
      commentCount: { status: false, videos: game?.commentCount },
      theme: game?.theme,
      date: game?.date
    }

    saveVideos()
  }

  initGame()
})


const current = useState('current', () => 0);
const next = useState('next', () => current.value + 1);
const mode = useState('mode', () => 'viewCount');
const modeText = useState('modeText', () => 'view');

const videoMapState = useState('videoMapState', () => videoMap);
const currentVideos = useState('currentVideos', () => videoMapState.value[mode.value]);

const currentStat = useState<number>('currentStat', () => currentVideos.value?.videos[current.value]?.view_count ?? 0);
const nextStat = useState<number>('nextStat', () => currentVideos.value?.videos[next.value]?.view_count ?? 0);

const isShowNextStat = useState('showStat', () => false);
const endGame = useState('endGame', () => false);
const blockAction = useState('block', () => false);
const isReady = useState('isReady', () => false);

const score = useState('score', () => 0);

function reset() {
  current.value = 0;
  next.value = 1;
  currentVideos.value = videoMapState.value[mode.value];
  isShowNextStat.value = false;
  endGame.value = false;
  blockAction.value = false;
  score.value = 0;
}

function handleSwitchMode(event: any) {
  mode.value = event.target.value;
  switch (mode.value) {
    case 'viewCount':
      modeText.value = 'view';
      reset();
      currentStat.value = currentVideos.value.videos[current.value].view_count;
      nextStat.value = currentVideos.value.videos[next.value].view_count;
      break;
    case 'likeCount':
      modeText.value = 'like';
      reset();
      currentStat.value = currentVideos.value.videos[current.value].like_count;
      nextStat.value = currentVideos.value.videos[next.value].like_count;
      break;
    case 'commentCount':
      modeText.value = 'comment';
      reset();
      currentStat.value = currentVideos.value.videos[current.value].comment_count;
      nextStat.value = currentVideos.value.videos[next.value].comment_count;
      break;
  }
}

function handleClick(event: any) {

  let targetNumber = event.target.value;
  let targetStat = null;
  let otherStat = null;

  let stat

  switch (mode.value) {
    case 'viewCount':
      stat = 'view_count'
      break;
    case 'likeCount':
      stat = 'like_count'
      break;
    case 'commentCount':
      stat = 'comment_count'
      break;
    default:
      stat = 'view_count'
  }

  if (targetNumber == current.value) {
    targetStat = currentStat.value
    otherStat = nextStat.value
  } else {
    targetStat = nextStat.value
    otherStat = currentStat.value
  }

  isShowNextStat.value = true;
  blockAction.value = true;

  setTimeout(() => {
    if (targetStat >= otherStat) {
      score.value++;

      if (score.value == currentVideos.value.videos.length - 1) {
        endGame.value = true;
        blockAction.value = true;
        currentVideos.value.status = true;
        saveVideos();
      } else {
        isShowNextStat.value = false;
        blockAction.value = false;
        current.value++;
        currentStat.value = currentVideos.value.videos[current.value][stat]

        next.value++;
        nextStat.value = currentVideos.value.videos[next.value][stat]
      }
    } else {
      endGame.value = true;
      blockAction.value = true;
      currentVideos.value.status = true;
      saveVideos();
    }

  }, 1000)
}

</script>

<template>
  <header>
    <h1>YTDLE</h1>
    <h2>Today's theme: {{ videoMapState.theme }}</h2>
    <nav v-if="isReady">
      <button :disabled="videoMapState.viewCount?.status" :value="'viewCount'" @click="handleSwitchMode($event)">View</button>
      <button :disabled="videoMapState.likeCount?.status" :value="'likeCount'" @click="handleSwitchMode($event)">Like</button>
      <button :disabled="videoMapState.commentCount?.status" :value="'commentCount'" @click="handleSwitchMode($event)">Comment</button>
    </nav>
  </header>

  <p v-if="!isReady" class="loading">Loading game...</p>

  <main v-else>
    <h2>Which video has more {{ modeText }} ?</h2>
    <p>Last update: {{ formatDate(videoMapState.date) }}</p>
    <p>Score: {{ score }}</p>

    <section>
      <div class="video">
        <iframe width="520" height="315" :src="'https://www.youtube.com/embed/' + currentVideos?.videos[current]?.youtube_id"></iframe>
        <p>{{ formatNumber(currentStat) }} {{ modeText }}s</p>
        <button :disabled="blockAction" :value="current" @click="handleClick($event)">{{ currentVideos?.videos[current]?.title }}</button>
      </div>
      <div class="video">
        <iframe width="520" height="315" :src="'https://www.youtube.com/embed/' + currentVideos?.videos[next]?.youtube_id"></iframe>
        <p v-bind:style="{ 'visibility': isShowNextStat ? 'visible' : 'hidden' }">{{ formatNumber(nextStat) }} {{ modeText }}s</p>
        <button :disabled="blockAction" :value="next" @click="handleClick($event)">{{ currentVideos?.videos[next]?.title }}</button>
      </div>
    </section>
  </main>

  <Teleport to="body">
    <modal :show="endGame" :score="score" @close="endGame = false">
    </modal>
  </Teleport>

  <footer>
    <p>submit your theme: </p>
    <input type="text" id="theme" />
    <button type="submit">send</button>
  </footer>
</template>
