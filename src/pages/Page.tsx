import { IonButton, IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from '@ionic/react';
import { useParams } from 'react-router';

import ExploreContainer from '../components/ExploreContainer';
import './Page.css';

const Page: React.FC = () => {
  const { name = '' } = useParams<{ name: string }>();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle className='tituloInicio'>App Calendário</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{name}</IonTitle>
          </IonToolbar>
        </IonHeader>
        {/* <ExploreContainer name={name} /> */}
        <div className='card-titulo'>
          <IonCard>

            <IonCardHeader>

              <IonCardTitle>Boas-Vindas</IonCardTitle>
              {/* <IonCardSubtitle>Card Subtitle</IonCardSubtitle> */}
            </IonCardHeader>

            <IonCardContent>Clique abaixo para entrar.</IonCardContent>
          </IonCard>
        </div>
      </IonContent>
        <div className='botao-acessar'>
        <>
          <IonButton routerLink='/calendario'>Acessar</IonButton>
          {/* <IonButton disabled={true}>Disabled</IonButton> */}
        </>
        </div>
    </IonPage>
  );
};

export default Page;
