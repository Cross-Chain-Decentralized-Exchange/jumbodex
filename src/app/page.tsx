"use client"

import LandingPageLayout from '@/components/layout/LandingPageLayout'
import { ProtoJumbo } from '@/utils/config/chain';

import React, { useEffect } from 'react'
import { useChainId, useSwitchChain } from 'wagmi';

const Page = (): React.JSX.Element => {

  const chainId = useChainId();
  const { switchChainAsync } = useSwitchChain();

  useEffect(() => {


    if (chainId !== ProtoJumbo.id) {

      console.log("current chain id is", chainId);

      switchChainAsync({ chainId: ProtoJumbo.id })

    }

    console.log("current chain id is", chainId);


  }, [])

  return (
    <div>

      <LandingPageLayout />

    </div>
  )
}

export default Page