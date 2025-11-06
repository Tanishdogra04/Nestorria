import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/data'

const Item = ({ property }) => {
  return (
    <Link
      to={`/listing/${property._id}`}
      className="block rounded-lg bg-white ring-1 ring-slate-900"
    >
      {/* IMAGE */}
      <div className="relative">
        <img
          src={property?.images?.[0] || '/placeholder.jpg'}
          alt={property?.title || 'Property image'}
          className="h-[13rem] w-full aspect-square object-cover rounded-t-xl"
        />
      </div>

      {/* DETAILS */}
      <div className="p-3">
        <div className="flexBetween">
          <h5 className="bold-16 my-1">{property?.propertyType}</h5>

          <div className="bold-15 text-secondary">
            ₹{property?.price?.sale || 0} | ₹{property?.price?.rent || 0}.00
            <span className="text-xs">/night</span>
          </div>
        </div>

        <div>
          <h4 className="h4 line-clamp-1">{property?.title}</h4>

          <div className="flex gap-4 py-2">
            <p className="flexCenter gap-x-2 border-r pr-4 font-[500]">
              <img src={assets.bed} alt="bed" width={21} />
              {property?.facilities?.bedrooms ?? '-'}
            </p>

            <p className="flexCenter gap-x-2 border-r pr-4 font-[500]">
              <img src={assets.bath} alt="bath" width={21} />
              {property?.facilities?.bathrooms ?? '-'}
            </p>

            <p className="flexCenter gap-x-2 border-r pr-4 font-[500]">
              <img src={assets.car} alt="car" width={21} />
              {property?.facilities?.garages ?? '-'}
            </p>

            <p className="flexCenter gap-x-2 pr-4 font-[500]">
              <img src={assets.ruler} alt="area" width={21} />
              {property?.area ?? '-'}
            </p>
          </div>
          <p className='pt-2 mb-4 line-clamp-2'>{property.description}</p>
        </div>
      </div>
    </Link>
  )
}

export default Item
