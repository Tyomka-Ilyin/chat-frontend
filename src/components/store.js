// import Vue from 'vue'
import Vuex from 'vuex'

// Vue.use(Vuex)

let store = new Vuex.Store({
    state: {
        users: [],
        messages: []
    },
    mutations: {
        ADD_USER(state, user){
            state.users.push(user)
        },

        ADD_MESSAGE(state, message){
            state.messages.push(message)
        },

        SET_MESSAGES(state, messages){
            state.messages = messages
        }
    },
    actions: {

    },
    getters: {
        USERS(state){
            return state.users
        },
        MESSAGES(state){
            return state.messages
        }
    },
});

export default store;