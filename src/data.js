export const API_KEY = 'AIzaSyAjbZdRM_RUDGujHCIKaVWd1WP6aJ799Rk';

export const value_conveter = (value) =>{
    if(value>1000000)
    {
        return Math.floor(value/1000000)+"M"
    }
    else if(value>=1000)
    {
        return Math.floor(value/1000)+"k";
    }
    else
    {
        return value;
    }

}