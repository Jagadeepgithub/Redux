// ******************************** another method ***********

//separate reducers do same as in script.js 


//*************Multiple reducers******** */
const redux = require('redux')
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
const rootReducer = combineReducer({
    pizza:reducerPizza,
    burger:reducerBurger
})

const store = createStore(rootReducer)

console.log('initial State = ',store.getState())

const unsbscribe = store.subscribe(()=> console.log('updated store = ',store.getState()))

store.dispatch(orderPizza())
store.dispatch(orderPizza())
store.dispatch(orderBurger())
store.dispatch(orderBurger())
store.dispatch(orderPizza())
store.dispatch(orderBurger())
unsbscribe();
store.dispatch(orderPizza())
store.dispatch(orderBurger())





    