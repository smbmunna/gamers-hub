

const getCroppedImageUrl=(url: string)=>{
    if(!url) return ""; 
    const target= url.indexOf('media/') + 'media/'.length; 
    const slicedUrl= url.slice(0, target); 
    const newUrl= slicedUrl + 'crop/600/400/' + url.slice(target); 
    return newUrl; 

}


export default getCroppedImageUrl; 