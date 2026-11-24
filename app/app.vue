<script setup lang="ts">
import '~/assets/css/main.css'

const videos = [
  {
    "videoId": "glKIWs2oYu4",
    "title": "Remind Là Một Kẻ Xốu Tính",
    "statistics": {
      "viewCount": 73570,
      "likeCount": 2534,
      "commentCount": 120
    }
  },
  {
    "videoId": "ioaWh0n4oag",
    "title": "BỌN TÔI LỪA ĐẢO GIỎI PHẾT!",
    "statistics": {
      "viewCount": 62677,
      "likeCount": 1574,
      "commentCount": 27
    }
  },
  {
    "videoId": "DztJybqrf54",
    "title": "3 NGÀY SINH NHẬT HOANG DÃ CỦA 3 CẶP KÍNH HÀ ĐÔNG",
    "statistics": {
      "viewCount": 133966,
      "likeCount": 3475,
      "commentCount": 78
    }
  },
]

const lastUpdate = "Nov 18 2026";

const current = useState('current', () => 0);
const next = useState('next', () => current.value + 1);

const currentStat = useState<number>('currentStat', () => videos[current.value]?.statistics.viewCount!);
const nextStat = useState<number>('nextStat', () => videos[next.value]?.statistics.viewCount!);

const isShowNextStat = useState('showStat', () => false);
const endGame = useState('endGame', () => false);
const blockAction = useState('block', () => false);
const mode = useState('mode', () => 'viewCount');
const modeText = useState('modeText', () => 'view');

const score = useState('score', () => 0);

function handleSwitchMode(event: any) {
  mode.value = event.target.value;
  switch (mode.value) {
    case 'viewCount':
      modeText.value = 'view';
      currentStat.value = videos[current.value]?.statistics.viewCount!;
      nextStat.value = videos[next.value]?.statistics.viewCount!;
      break;
    case 'likeCount':
      modeText.value = 'like';
      currentStat.value = videos[current.value]?.statistics.likeCount!;
      nextStat.value = videos[next.value]?.statistics.likeCount!;
      break;
    case 'commentCount':
      modeText.value = 'comment'
      currentStat.value = videos[current.value]?.statistics.commentCount!;
      nextStat.value = videos[next.value]?.statistics.commentCount!;
      break;
  }
}

function handleClick(event: any) {

  let targetNumber = event.target.value;
  let targetStat = null;
  let otherStat = null;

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

      if (score.value == videos.length - 1) {
        endGame.value = true;
        blockAction.value = true;
      } else {
        isShowNextStat.value = false;
        blockAction.value = false;
        current.value++;
        next.value++;
      }
    } else {
      endGame.value = true;
      blockAction.value = true;
    }

  }, 1000)
}

</script>

<template>
  <header>
    <h1>YTDLE</h1>
    <h2>Today's theme: CKG</h2>
    <nav>
      <button :value="'viewCount'" @click="handleSwitchMode($event)">View</button>
      <button :value="'likeCount'" @click="handleSwitchMode($event)">Like</button>
      <button :value="'commentCount'" @click="handleSwitchMode($event)">Comment</button>
    </nav>
  </header>

  <main>
    <h2>Which video has more {{ modeText }} ?</h2>
    <p>Last update: {{ lastUpdate }}</p>
    <p>Score: {{ score }}</p>

    <section>
      <div class="video">
        <iframe width="520" height="315" :src="'https://www.youtube.com/embed/' + videos[current]?.videoId"></iframe>
        <p>{{ formatNumber(currentStat) }} {{ modeText }}s</p>
        <button :disabled="blockAction" :value="current" @click="handleClick($event)">{{ videos[current]?.title
          }}</button>
      </div>
      <div class="video">
        <iframe width="520" height="315" :src="'https://www.youtube.com/embed/' + videos[next]?.videoId"></iframe>
        <p v-bind:style="{ 'visibility': isShowNextStat ? 'visible' : 'hidden' }">{{ formatNumber(nextStat) }} {{
          modeText }}s</p>
        <button :disabled="blockAction" :value="next" @click="handleClick($event)">{{ videos[next]?.title }}</button>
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
