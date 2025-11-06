import React from 'react'

const Title = ({ title1, title2, para, titleStyles, title2Styles, paraStyles }) => {
  return (
    <div className={`${titleStyles}`}>
      <h4 className="text-yellow-500 text-sm font-semibold tracking-wide mb-2">
        {title1}
      </h4>
      <h1 className={`${title2Styles} text-5xl md:text-6xl font-bold text-gray-800 leading-tight`}>
        {title2}
      </h1>
      <p className={`${paraStyles} text-gray-600 mt-4 max-w-md`}>
        {para
          ? para
          : 'Experience modern living through well-presented properties, professional support, and thoughtfully designed spaces.'}
      </p>
    </div>
  )
}

export default Title
