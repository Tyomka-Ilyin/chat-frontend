import { createApp } from 'vue'
import App from './App.vue'
import store from './components/store'

import 'bootstrap/dist/css/bootstrap.min.css'

import VueSocketIO from 'vue-3-socket.io'
import io from 'socket.io-client'

const app = createApp(App)

const optionsVueIo = new VueSocketIO({
    debug: true,
    connection: io('https://chat-server-zmq2.onrender.com/',{ transports : ['websocket'] }),
    // connection: io('localhost:3000',{ transports : ['websocket'] }),
    extraHeaders: {"Access-Control-Allow-Origin": '*'},
    // vuex: {
    //   store,
    //   actionPrefix: 'SOCKET_',
    //   mutationPrefix: 'SOCKET_',
    // },
  })

app.use(optionsVueIo)
app.use(store)

app.mount('#app')
