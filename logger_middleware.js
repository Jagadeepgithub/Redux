//how we have to use miidleware and y 
// we have to use call, fetch apis and more

const redux = require('redux')
//install the pacage with npm i redux-logger

//we have to access the package here
const reduxLogger = require('redux-logger')

//we have to acess the create logger method from that pacage
const logger = reduxLogger.createLogger();

//where we should link this middleware library
//we have to acceds from redux applyMiddleware from redux library
const applyMiddleware = redux.applyMiddleware;


const createStore = redux.createStore
//we can combine two reducers or multiple reduccers
const combineReducer = redux.combineReducers;

const ORDER_PIZZA = 'ORDER_PIZZA'
const ORDER_BURGER = 'ORDER_BURGER'



function orderPizza(){
    return{
        type:ORDER_PIZZA
    }
}
function orderBurger(){
    return{
        type:ORDER_BURGER
    }
}

const initialStatePizza = {
    PizzaBase:100
}
const initialStateBurger = {
    BurgerBase:200
}

const reducerPizza = (state=initialStatePizza, action)=>{
    switch (action.type) {
        case ORDER_PIZZA:
            return{
                ...state,
                PizzaBase : state.PizzaBase-1
            }
            
    
        default:
            return state;
    }
}
const reducerBurger = (state=initialStateBurger, action)=>{
    switch (action.type) {
        case ORDER_BURGER:
            return{
                ...state,
                BurgerBase : state.BurgerBase - 1
            }
            
    
        default:
            return state;
    }
}
//before creating store  combine reducers it is in object
//this will give in key value so prefer to give key 
const rootReducer = combineReducer({
    pizza:reducerPizza,
    burger:reducerBurger
})

//we have to our second parameter inside with argument
//we can add here multiple middle wares by separating arguments with comma(,)
const store = createStore(rootReducer,applyMiddleware(logger))

console.log('initial State = ',store.getState())

//const unsbscribe = store.subscribe(()=> console.log('updated store = ',store.getState()))
//{} because we will use logger middleware it will take over and we will logs all initial states
const unsbscribe = store.subscribe(()=> {}) 

store.dispatch(orderPizza())
store.dispatch(orderPizza())
store.dispatch(orderBurger())
store.dispatch(orderBurger())
store.dispatch(orderPizza())
store.dispatch(orderBurger())
unsbscribe();
store.dispatch(orderPizza())
store.dispatch(orderBurger())
