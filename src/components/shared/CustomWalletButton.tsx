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

                );
              }
              if (chain.unsupported) {
                return (
                  <Button onClick={openChainModal} variant={"custom"} size={"custom"}>
                    Wrong network
                  </Button>


                );
              }
              return (
                <div style={{ display: 'flex', gap: 12 }}>

                  <Button onClick={openAccountModal} variant={"custom4"} size={"custom4"} className='max-w-[13rem] w-full h-[3rem] block px-2 text-sm sm:text-lg md:text-xl sm:hidden rounded-lg'>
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