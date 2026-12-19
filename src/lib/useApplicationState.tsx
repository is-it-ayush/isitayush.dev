import { useContext, useEffect, useState, createContext } from 'react';
import {
  DEFAULT_PIGMENT,
  applyPigmentAttribute,
  type Pigment,
} from './pigments';

export type Theme = 'dark' | 'light';
export type ApplicationState = {
  theme?: Theme;
  pigment: Pigment;
  manualPigment: boolean;
};
type ApplicationStateContext = [
  ApplicationState,
  (updatedState: Partial<ApplicationState>) => void,
];

const ApplicationStateContext = createContext<ApplicationStateContext | null>(
  null,
);

interface ApplicationStateProviderProps {
  children: React.ReactNode;
}
export const ApplicationStateProvider = ({
  children,
}: ApplicationStateProviderProps) => {
  // state holder
  const [appState, setAppState] = useState<ApplicationState>({
    pigment: DEFAULT_PIGMENT,
    manualPigment: false,
  });

  useEffect(() => {
    applyPigmentAttribute(appState.pigment);
  }, [appState.pigment]);

  // partial state setter
  function updateAppState(updatedState: Partial<ApplicationState>): void {
    setAppState((prev) => ({
      ...prev,
      ...updatedState,
    }));
  }

  return (
    <ApplicationStateContext.Provider value={[appState, updateAppState]}>
      {children}
    </ApplicationStateContext.Provider>
  );
};

export const useApplicationState = () => {
  const context = useContext(ApplicationStateContext);
  if (!context) {
    throw new Error(
      'useApplicationState must be used within an ApplicationStateProvider',
    );
  }
  return context;
};
