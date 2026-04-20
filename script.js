//here we use redux
const redux = require('redux') //here .. because we already instaalled redux pacage
const createStore = redux.createStore; // here it is srikeoff becz we have implemented way we can use reduxtool




//first action in redux 
//creating an object plain javascript object

const ORDER_PIZZA = 'ORDER_PIZZA'
//define a object as it in global space

//Action
//down we created 
/*const action = {
    type:ORDER_PIZZA,
    //we will write another property name
    //with direct comma(,) here we through error
    //because we created directly in global scope, so we need to define obj
    shop_name:"Pizza shop"
}*/
//Action creator => it is a function which returns action
function orderPizza() {
    //here we hvae to refturning an action
    return{
        type:ORDER_PIZZA,
        shop_name:"Pizza Shop"
    }
}

//Reducer
//i am giving my initial state here
const initialState = {
    //we can use multiple in reducers
    pizzaBase:100,
    toppings:['cheeze','capsicum']
}

//defineng reducer it is a function
//here we give two state and action
const reducer = (state= initialState,action)=>{
    //next updated state
    //we use switch case
    switch (action.type){
        case ORDER_PIZZA:
            return{
                //using spread operators we remain total same in state which we want to change we can update
                ...state,
                //only updating pizzbase not the toppings so we use spread operators
                pizzaBase:state.pizzaBase-1
            }
        default:
            return state;
    }
}

//store
//1. Store needs to hold application
const store = createStore(reducer) //here why we take reduceer without initial state because in reducer we can apply for it

// 2. It exposes method called getState which gives your application access to the current state in the store.
console.log(`initial state:`, store.getState()) //by getstate we can our state of initial states

//3. Registers listeners via subscribe(listener)
const unsubscribe = store.subscribe(()=> console.log('updated state:', store.getState())) //this subscribe method is the state is redux store changes when it is updatted it is a function

//4. Allows state to be updated via dispatch(action)
store.dispatch(orderPizza())  //here it checks what actions we made and it gives value to the subscribe to update
store.dispatch(orderPizza()) 
store.dispatch(orderPizza()) //it will take action how many time we use this

//5. Handles unregistering of listners via the function returned by subscribe(listner)
//creating a variable to retunen it is unsbscribe
unsubscribe(); //it stops the flow of a function of a subscribe
store.dispatch(orderPizza())
