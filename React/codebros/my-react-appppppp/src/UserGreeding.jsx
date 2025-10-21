function UserGreeding(props){
    if(props.isLoggedin){
        return<><h1>hii {props.name}</h1></>
    }
    else{
        return<><h1>Please log in.</h1> </>
    }

}
export default UserGreeding