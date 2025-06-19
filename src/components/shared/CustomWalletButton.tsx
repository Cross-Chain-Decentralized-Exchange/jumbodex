import { ConnectButton } from '@rainbow-me/rainbowkit';
import CustomGradientButton from './CustomGradientButton';
import { Button } from '../ui/button';
export const ConnectWallet = () => {
  return (
    <ConnectButton.Custom>
      {({
        account,
        chain,
        openAccountModal,
        openChainModal,
        openConnectModal,
        authenticationStatus,
        mounted,
      }) => {
    
        const ready = mounted && authenticationStatus !== 'loading';
        const connected =
          ready &&
          account &&
          chain &&
          (!authenticationStatus ||
            authenticationStatus === 'authenticated');
        return (
          <div
            {...(!ready && {
              'aria-hidden': true,
              'style': {
                opacity: 0,
                pointerEvents: 'none',
                userSelect: 'none',
              },
            })}
          >
            {(() => {
              if (!connected) {
                return (
                  <Button onClick={openConnectModal} variant={"custom3"} size={"custom3"}>
                    Connect Wallet
                  </Button>

                  // <CustomGradientButton name='Connect Wallet' size='lg' className='h-[4rem] w-[12rem] hover:bg-transparent text-xl content-font' onClick={openConnectModal}/>

                );
              }
              if (chain.unsupported) {
                return (
                  <Button onClick={openChainModal} variant={"custom"} size={"custom"}>
                    Wrong network
                  </Button>

                // <CustomGradientButton name='Wrong network' size='lg' className='h-[4rem] w-[12rem] hover:bg-transparent text-xl content-font' onClick={openChainModal}/>

                );
              }
              return (
                <div style={{ display: 'flex', gap: 12 }}>
                  {/* <CustomGradientButton
                    onClick={openChainModal}
                    className='h-[4rem] w-[12rem] hover:bg-transparent text-xl content-font'
                    size={"lg"}
                    name={`${chain.name}`}
                    icon=
                    {chain.hasIcon && (
                      <div
                        style={{
                          background: chain.iconBackground,
                          width: 12,
                          height: 12,
                          borderRadius: 999,
                          overflow: 'hidden',
                          marginRight: 4,
                        }}
                      >
                        {chain.iconUrl && (
                          <img
                            alt={chain.name ?? 'Chain icon'}
                            src={chain.iconUrl}
                            style={{ width: 12, height: 12 }}
                          />
                        )}
                      </div>
                    )}
                    /> */}

                  {/* for icon and chain name */}
                  {/* <Button
                    onClick={openChainModal}
                    variant={"custom"} size={"custom"}
                  >
                    {chain.hasIcon && (
                      <div
                        style={{
                          background: chain.iconBackground,
                          width: 12,
                          height: 12,
                          borderRadius: 999,
                          overflow: 'hidden',
                          marginRight: 4,
                        }}
                      >
                        {chain.iconUrl && (
                          <img
                            alt={chain.name ?? 'Chain icon'}
                            src={chain.iconUrl}
                            style={{ width: 12, height: 12 }}
                          />
                        )}
                      </div>
                    )}
                    {chain.name}
                  </Button> */}



                  {/* <CustomGradientButton 
                    onClick={openAccountModal} 
                    size={"lg"}
                    name={`${account.displayName} ${account.displayBalance? `(${account.displayBalance})`: ''}`}
                    className='h-[4rem] w-[12rem] hover:bg-transparent text-xl content-font'
                    
                    /> */}

                  <Button onClick={openAccountModal} variant={"custom4"} size={"custom4"} className='max-w-[13rem] w-full h-[3rem] block px-2 text-sm sm:text-lg md:text-xl sm:hidden rounded-lg'>
                    {/* {account.displayName} */}
                    {account.displayBalance
                      ? ` (${account.displayBalance})`
                      : ''}
                  </Button>
                  <Button onClick={openAccountModal} variant={"custom4"} size={"custom4"} className='w-[22rem] hidden sm:block'>
                    {account.displayName}
                    {account.displayBalance
                      ? ` (${account.displayBalance})`
                      : ''}
                  </Button>
                </div>
              );
            })()}
          </div>
        );
      }}
    </ConnectButton.Custom>
  );
};