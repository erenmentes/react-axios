import React from 'react'

const ImageItem = ({image}) => {
  return (
    <div>
        {console.log(image)}
        <img className='imageListImage' src={image.urls.small} alt={image.alt_description} />
    </div>
  )
}

export default ImageItem