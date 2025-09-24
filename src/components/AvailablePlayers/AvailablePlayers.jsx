import React, { use } from 'react'
import userImg from '../../assets/user-1.png'
import flagImg from "../../assets/report-1.png"
const AvailablePlayers = ({ playersPromise }) => {
    const players = use(playersPromise)
    // console.log(players)
    return (

        <div className='flex flex-wrap justify-center gap-4 max-w-[1320px] mx-auto'>

            {players.map(player => {

                return <div key={player.id} className="card bg-base-100 w-96 shadow-sm p-4">
                    <figure>
                        <img className="rounded-xl max-h-44 w-full object-cover object-top"
                            src={player.image} alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <div className='flex'>
                            <img className='mr-4' src={userImg} alt="" />
                            <h2 className="card-title">{player.name}</h2>

                        </div>
                        <div className='flex justify-between'>
                            <div className='flex gap-1.5'><img src={flagImg} alt="" /> <h2>{player.country}</h2></div> <h2>{player.country}</h2>
                        </div>

                        <div>Rating: <span>{player.rating}</span></div>
                        <div className='flex justify-between my-2'><h2>{player.batting_style}</h2>
                            <h2>{player.bowling_style}</h2></div>
                        <div className="card-actions justify-between items-center">
                            <h2>price : {player.price}</h2><button className="btn ">Choose Player</button>
                        </div>
                    </div>
                </div>


            })}





        </div>
    )
}

export default AvailablePlayers