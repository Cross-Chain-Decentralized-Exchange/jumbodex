import React from 'react'

const RulesLayout = (): React.JSX.Element => {
    return (

        <div className='flex items-center justify-start w-full flex-col p-5 bg-newThemeColor2 gap-7 lg:mr-11'>
        {/* <div className='flex items-center justify-start w-full flex-col p-5 bg-[#9691911A] gap-7 lg:max-w-[648px] '> */}

            <div className='flex items-center justify-start w-full'>

                <span className='text-left text-xl font-semibold text-newThemeColor content-font'>Rules and Regulations -</span>

            </div>

            <div className='flex justify-start flex-col w-full content-font'>
                <span className='text-left text-xl w-full font-semibold text-newThemeColor'>Staking -</span>

                <ul className='text-left w-full text-lg font-extralight list-disc px-5 text-newThemeColor'>

                    <li>The minimum amount to stake is 2000 JNFTC</li>

                    <li>Staked JNFTC is locked for a minimum staking period of 3 years. During this period,
                        the user cannot unstake</li>

                    <li>Emits a Staked event with the user’s address, staked amount, and timestamp</li>

                </ul>
            </div>
            <div className='flex items-center justify-start flex-col w-full content-font'>

                <span className='text-left text-xl w-full font-semibold text-newThemeColor'>Unstaking -</span>

                <ul className='text-left w-full text-lg font-extralight list-disc px-5 text-newThemeColor'>


                <li>Only stakes older than the minimum staking period (3 years) can be unstaked.</li>

                <li>Stakes still within the 3-year lock period cannot be withdrawn.</li>

                <li>Emits an Unstaked event with the user’s address, unstaked amount, and timestamp</li>

                </ul>
            </div>
            <div className='flex items-center justify-start flex-col w-full content-font'>

                <span className='text-left text-xl font-semibold w-full text-newThemeColor'>Rewards -</span>

                <ul className='text-left w-full text-lg font-extralight list-disc px-5 text-newThemeColor'>

                <li>Rewards are calculated for stakes locked for at least 90 days from the last Claim Time stamp.</li>

                <li>Stakes with shorter durations are not eligible</li>
                   <li>Annual reward rate is 8%.</li> 

                <li>The compute Reward function calculates rewards without transferring JNFTC</li>

                <li>Users cannot claim rewards if they have no eligible stakes, or their stakes haven’t met the
                    90-day reward threshold since the last claim.</li>
                </ul>

            </div>

        </div>
    )
}

export default RulesLayout
















