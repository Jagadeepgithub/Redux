//5. accessing the packages
const redux = require('redux')
const createStore = redux.createStore;

//7. installing pacages 
//npm i axios
//npm install redux-thunk
//8.we have to here acees apply middle ware
const applyMiddleware = redux.applyMiddleware;
//9. we havee to acees redux-thunk pacage
const thun = require('redux-thunk') //by using thunk like this we woill get error as it is a version 3 we have to use .thunk
const thunk = require('redux-thunk').thunk
//11. using axios we have to request api to an end point
const axios = require('axios')



//2. action types
const FETCH_REQUEST = 'FETCH_REQUEST'
const FETCH_SUCCESS = 'FETCH_SUCCESS'
const FETCH_ERROR = 'FETCH_ERROR'



//1. state
const initialState = {
    loading: false,
    products : [],
    error : false
}

//3. Actions creator
function fetchRequest(){
    return{
        type:FETCH_REQUEST
    }
}
//here once the data is sucees then we have to get product details
function fetchSuccess(products){
    return{
        type:FETCH_SUCCESS,
        payload:products
    }
}
function fetchError(){
    return{
        type:FETCH_ERROR
    }
}

//4.Reducers
const reducer = (state=initialState,action)=>{
    switch (action.type) {
        case FETCH_REQUEST:
            return{
                ...state,//first always we have to copy our entire state
                loading:true
            }
        case FETCH_SUCCESS:
            return{
                ...state,
                loading:false, //why false because once the loading is true the spinner will appear so to close the spinner
                products:action.payload
            }
        case FETCH_ERROR:
            return{
                ...state,
                loading:false,
                error:true
            }
    
        default:
            return state;
    }
} 


//12. Thunk Action creator
//12.we have to define action creator =>//12.we have to define action creator => action creator return the actions, using redux-thunk, action creator return the actions, functions
const fetchProducts = () =>{
    return function(dispatch){ //here finction does not have to be pure
        //Alllowed to perform side effects such as 
        // Asynchronous API call we can dispatch actions inside this functions
        //dispatch is a parameter
        //here ew have to get by axios request ny fake store api
        dispatch(fetchRequest())
        axios.get('https://fakestoreapi.com/products')//giving wrong url we will get error
        .then(res =>{
            //res.data
            //if i want only title from api calls 
            const products =res.data.map((product)=> product.title)
            //console.log(products) //=> this will give total data
            //after successing data i want dispaly success mag
            dispatch(fetchSuccess(products))

        }).catch(error=>{
            dispatch(fetchError())
        })

    }
}
//6. cresating a store
//10. passing as an sexcond argument applymiddleware
const store = createStore(reducer,applyMiddleware(thunk))

//13. subscribe store
store.subscribe(() => console.log(store.getState()))
//14. dispatching fetch products to log in console
store.dispatch(fetchProducts())
