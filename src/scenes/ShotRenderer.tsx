import React from 'react';
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { Character2D } from '../components/Character2D';
import { FloatingBalance } from '../components/FloatingBalance';
import { HandInsert2D } from '../components/HandInsert2D';
import { DepthPlane, MultiPlaneCamera } from '../components/MultiPlaneCamera';
import { SpeechOverlay } from '../components/SpeechOverlay';
import { Weather2D } from '../components/Weather2D';
import { CinemaLighting } from '../core/lightingOverlays';
import type { MouthShape } from '../core/useVoiceRMS';
import type { ShotCue } from '../data/cues';
import { LOCATIONS } from '../data/dimensions';
import { AirportTerminal } from '../environments/AirportTerminal';
import { ApartmentHallway } from '../environments/ApartmentHallway';
import { BroadcastArena } from '../environments/BroadcastArena';
import { CityStreet } from '../environments/CityStreet';
import { DinerBooth } from '../environments/DinerBooth';
import { KitchenSet } from '../environments/KitchenSet';
import { ParkBench } from '../environments/ParkBench';
import { TVStudioSet } from '../environments/TVStudioSet';
import { ValetCurb } from '../environments/ValetCurb';

interface ShotRendererProps {
  shot: ShotCue;
  mouthShape: MouthShape;
  activeSpeaker: string | null;
}

const ease = Easing.inOut(Easing.cubic);

export const ShotRenderer: React.FC<ShotRendererProps> = ({ shot, mouthShape, activeSpeaker }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const dur = Math.max(0.2, shot.endSec - shot.startSec);
  const p = Math.max(0, Math.min(1, (t - shot.startSec) / dur));
  const e = ease(p);

  const talk = (id: string): MouthShape => (activeSpeaker === id ? mouthShape : 'rest');

  const apFloor = LOCATIONS.airport.FLOOR_Y;
  const stFloor = LOCATIONS.sidewalk.FLOOR_Y;
  const hlFloor = LOCATIONS.hallway.FLOOR_Y;
  const dnSeat = LOCATIONS.diner.CHAIR_SEAT_Y;
  const ktSeat = LOCATIONS.kitchen.CHAIR_SEAT_Y;
  const pkSeat = LOCATIONS.park.CHAIR_SEAT_Y;
  const tvFloor = LOCATIONS.studio.FLOOR_Y;
  const vlFloor = LOCATIONS.valet.FLOOR_Y;
  const arFloor = LOCATIONS.arena.FLOOR_Y;

  switch (shot.id) {
    // ================= ACT 1: AIRPORT COLD OPEN (0.00 - 30.10s) =================
    case 1:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-24, 18])} cameraZoom={interpolate(e, [0, 1], [1.0, 1.05])}>
          <DepthPlane depth={0.7}><AirportTerminal variant="kiosk" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={580 + e * 40} y={apFloor} pose="stand_idle" expression="deadpan" lookX={0.7} lookY={-0.1} />
              <Character2D id="goldWatch" x={920} y={apFloor} pose="stand_idle" expression="smirk" lookX={0.3} />
            </svg>
          </DepthPlane>
          <Weather2D mode="dust" intensity={0.6} />
          <CinemaLighting mood="airport_cool" lightX={1240} lightY={240} idSuffix="s1" />
        </MultiPlaneCamera>
      );

    case 2:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [60, 140])} cameraZoom={interpolate(e, [0, 1], [1.12, 1.24])}>
          <DepthPlane depth={0.7}><AirportTerminal variant="kiosk" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={560} y={apFloor} pose="stand_idle" expression="deadpan" lookX={0.8} opacity={0.9} blurPx={1.5} />
              <Character2D id="goldWatch" x={960} y={apFloor} pose="flex_watch" expression="smirk" lookX={-0.5} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="airport_cool" lightX={980} lightY={220} idSuffix="s2" />
        </MultiPlaneCamera>
      );

    case 3:
      return (
        <MultiPlaneCamera cameraY={interpolate(e, [0, 1], [10, -45])} cameraZoom={interpolate(e, [0, 1], [1.22, 1.32])}>
          <DepthPlane depth={0.7}><AirportTerminal variant="kiosk" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="goldWatch" x={960} y={apFloor} pose="flex_watch" expression="smirk" />
              <FloatingBalance x={960} y={apFloor - 425} amount="$14.37" tone="low" opacity={interpolate(p, [0.2, 1], [0, 0.55])} fontSize={44} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="airport_cool" lightX={960} lightY={200} idSuffix="s3" />
        </MultiPlaneCamera>
      );

    case 4:
      return (
        <MultiPlaneCamera handheld={0.45} cameraZoom={1.34} cameraY={-48}>
          <DepthPlane depth={0.7} blurPx={2}><AirportTerminal variant="kiosk" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="goldWatch" x={960} y={apFloor} pose="stand_idle" expression="smirk" lookX={0.5} />
              <FloatingBalance x={960} y={apFloor - 430} amount="$14.37" tone="low" fontSize={48} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="airport_cool" lightX={960} lightY={200} idSuffix="s4" />
        </MultiPlaneCamera>
      );

    case 5:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-80, 20])} cameraZoom={1.06}>
          <DepthPlane depth={0.7}><AirportTerminal variant="fruit_stand" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="goldWatch" x={580} y={apFloor} pose="flex_watch" expression="smirk" opacity={0.9} blurPx={1.2} />
              <Character2D id="cardiganWoman" x={1020} y={apFloor} pose="lean_look_down" expression="neutral" lookX={0.4} lookY={0.7} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="airport_warm_counter" lightX={1060} lightY={260} idSuffix="s5" />
        </MultiPlaneCamera>
      );

    case 6:
      return <HandInsert2D variant="dimes_banana" localProgress={p} />;

    case 7:
      return (
        <MultiPlaneCamera cameraY={interpolate(e, [0, 1], [15, -45])} cameraZoom={interpolate(e, [0, 1], [1.14, 1.24])}>
          <DepthPlane depth={0.7}><AirportTerminal variant="fruit_stand" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="cardiganWoman" x={960} y={apFloor} pose="lean_look_down" expression="neutral" headTint="#FFE6B0" />
              <FloatingBalance x={960} y={apFloor - 400} amount="$2,400,000" tone="gold" opacity={interpolate(p, [0, 0.35], [0, 1])} fontSize={50} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="airport_warm_counter" lightX={960} lightY={220} idSuffix="s7" />
        </MultiPlaneCamera>
      );

    case 8:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.06, 1.28])} cameraX={interpolate(e, [0, 1], [0, -40])}>
          <DepthPlane depth={0.7}><AirportTerminal variant="kiosk" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={580} y={apFloor} pose="stand_idle" expression="neutral" lookX={0.8} lookY={-0.3} />
              <Character2D id="goldWatch" x={1000} y={apFloor} flipX pose="stand_idle" expression="angry" lookX={-0.8} />
              <FloatingBalance x={1000} y={apFloor - 430} amount="$14.37" tone="low" fontSize={40} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="airport_cool" lightX={960} lightY={240} idSuffix="s8" />
        </MultiPlaneCamera>
      );

    case 9:
      return (
        <MultiPlaneCamera cameraZoom={1.36} cameraY={-24} handheld={0.5}>
          <DepthPlane depth={0.7} blurPx={2.5}><AirportTerminal variant="kiosk" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="goldWatch" x={980} y={apFloor} flipX pose="stand_idle" expression="angry" mouthShape={talk('goldWatch')} lookX={-0.7} />
            </svg>
          </DepthPlane>
          <SpeechOverlay text="Mind your business, pal." x={760} y={295} tailSide="right" startSec={19.99} endSec={21.55} />
          <CinemaLighting mood="airport_cool" lightX={960} lightY={240} idSuffix="s9" />
        </MultiPlaneCamera>
      );

    case 10:
      return <HandInsert2D variant="napkin_slide" localProgress={p} />;

    case 11:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.14, 1.06])}>
          <DepthPlane depth={0.7}><AirportTerminal variant="fruit_stand" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="goldWatch" x={390} y={apFloor} pose="stand_idle" expression="angry" opacity={0.75} blurPx={2} scale={0.88} />
              <Character2D id="you" x={780} y={apFloor} pose="stand_idle" expression="deadpan" mouthShape={talk('you')} lookX={0.8} />
              <Character2D id="cardiganWoman" x={1120} y={apFloor} flipX pose="stand_idle" expression="half_smile" lookX={-0.6} />
              <FloatingBalance x={1120} y={apFloor - 398} amount="$2,400,000" tone="gold" fontSize={36} />
            </svg>
          </DepthPlane>
          <SpeechOverlay text="The register's busted." x={720} y={325} tailSide="bottom" startSec={24.71} endSec={26.20} />
          <CinemaLighting mood="airport_warm_counter" lightX={960} lightY={250} idSuffix="s11" />
        </MultiPlaneCamera>
      );

    case 12:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.1, 0.96])} cameraY={interpolate(e, [0, 1], [18, -32])}>
          <DepthPlane depth={0.65}><AirportTerminal variant="concourse_wide" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="extra1" x={280 + e * 140} y={apFloor} pose="walk" walkPhase={t * 6.2} />
              <FloatingBalance x={280 + e * 140} y={apFloor - 378} amount="$84.12" tone="low" fontSize={32} />
              <Character2D id="extra2" x={640 - e * 100} y={apFloor} flipX pose="walk" walkPhase={t * 5.8 + 1} />
              <FloatingBalance x={640 - e * 100} y={apFloor - 365} amount="$19,400" tone="neutral" fontSize={32} />
              <Character2D id="you" x={960} y={apFloor} pose="stand_idle" expression="neutral" />
              <Character2D id="extra3" x={1290 + e * 90} y={apFloor} pose="walk" walkPhase={t * 5.5 + 2} />
              <FloatingBalance x={1290 + e * 90} y={apFloor - 392} amount="$3.09" tone="low" fontSize={32} />
              <Character2D id="extra1" x={1580 - e * 120} y={apFloor} flipX pose="walk" walkPhase={t * 6.0 + 3} />
              <FloatingBalance x={1580 - e * 120} y={apFloor - 378} amount="$412,800" tone="gold" fontSize={34} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="airport_cool" lightX={960} lightY={220} idSuffix="s12" />
        </MultiPlaneCamera>
      );

    // ================= ACT 2: "AT FIRST, IT'S AMAZING." (30.10 - 46.09s) =================
    case 13:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-90, 90])}>
          <DepthPlane depth={0.7}><CityStreet mood="golden" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="extra1" x={1440 - e * 190} y={stFloor} flipX pose="walk" walkPhase={t * 5.5} blurPx={2} />
              <FloatingBalance x={1440 - e * 190} y={stFloor - 380} amount="$1,920" tone="neutral" blurPx={1.5} fontSize={30} />
              <Character2D id="you" x={860 + e * 90} y={stFloor} pose="walk" heldProp="coffee" walkPhase={t * 6.4} expression="half_smile" />
            </svg>
          </DepthPlane>
          <Weather2D mode="dust" intensity={0.7} />
          <CinemaLighting mood="day_golden" lightX={760} lightY={200} idSuffix="s13" />
        </MultiPlaneCamera>
      );

    case 14:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-30, 40])} cameraZoom={1.08}>
          <DepthPlane depth={0.75}><ApartmentHallway /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={760 - e * 65} y={hlFloor} pose="walk" walkPhase={t * 4.2} expression="deadpan" lookX={0.7} />
              <Character2D id="landlord" x={1150} y={hlFloor} flipX pose="hold_prop" heldProp="clipboard" expression="smirk" />
              <FloatingBalance x={1150} y={hlFloor - 405} amount="$1,105" tone="neutral" fontSize={38} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="hallway_amber" lightX={960} lightY={180} idSuffix="s14" />
        </MultiPlaneCamera>
      );

    case 15:
      return <HandInsert2D variant="tip_twenty" localProgress={p} />;

    case 16:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.0, 1.12])}>
          <DepthPlane depth={0.7}><KitchenSet mood="afternoon" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="mom" x={960} y={ktSeat} pose="sit_chair" behindTable expression="tired" heldProp="scissors" lookY={0.7} />
              <FloatingBalance x={960} y={ktSeat - 365} amount="$42.00" tone="low" fontSize={40} />
            </svg>
          </DepthPlane>
          <Weather2D mode="dust" intensity={0.7} />
          <CinemaLighting mood="kitchen_afternoon" lightX={620} lightY={240} idSuffix="s16" />
        </MultiPlaneCamera>
      );

    case 17:
      return <HandInsert2D variant="phone_paid" localProgress={p} />;

    case 18:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-20, 30])} cameraZoom={1.14}>
          <DepthPlane depth={0.68}><ParkBench /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="maya" x={980} y={pkSeat} flipX pose="shrug" expression="half_smile" lookX={-0.5} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="day_golden" lightX={1160} lightY={230} idSuffix="s18" />
        </MultiPlaneCamera>
      );

    case 19:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.1, 1.02])} handheld={0.2}>
          <DepthPlane depth={0.68}><ParkBench /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={820} y={pkSeat} pose="sit_chair" expression="smile" lookX={0.6} />
              <Character2D id="maya" x={1100} y={pkSeat} flipX pose="point" expression="half_smile" mouthShape={talk('maya')} lookX={-0.6} />
            </svg>
          </DepthPlane>
          <SpeechOverlay text="Cool. Still your turn for fries." x={1180} y={310} tailSide="bottom" startSec={43.69} endSec={45.75} />
          <CinemaLighting mood="day_golden" lightX={960} lightY={240} idSuffix="s19" />
        </MultiPlaneCamera>
      );

    // ================= ACT 3: "THEN IT GETS BIGGER." (46.09 - 60.65s) =================
    case 20:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.0, 1.32])}>
          <DepthPlane depth={0.75}><TVStudioSet variant="corridor" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="stagehand" x={680} y={tvFloor} pose="point" expression="neutral" />
              <Character2D id="you" x={960} y={tvFloor} pose="walk" walkPhase={t * 6.0} expression="neutral" />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="studio_bright" lightX={960} lightY={320} idSuffix="s20" />
        </MultiPlaneCamera>
      );

    case 21:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-40, 40])} cameraZoom={1.05}>
          <DepthPlane depth={0.75}><TVStudioSet variant="talk_show" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={740} y={tvFloor - 40} pose="stand_idle" behindTable expression="deadpan" lookX={0.7} />
              <Character2D id="charityFounder" x={1180} y={tvFloor - 40} flipX pose="shrug" behindTable expression="smile" lookX={-0.6} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="studio_bright" lightX={960} lightY={180} idSuffix="s21" />
        </MultiPlaneCamera>
      );

    case 22:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.14, 1.28])} cameraX={80}>
          <DepthPlane depth={0.75}><TVStudioSet variant="talk_show" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="charityFounder" x={1100} y={tvFloor - 40} flipX pose="stand_idle" behindTable expression={p > 0.45 ? 'shock' : 'smirk'} />
              <FloatingBalance x={1100} y={tvFloor - 445} amount="$0.84" tone="low" blink={Math.sin(t * 14) > -0.35 ? 1 : 0.4} fontSize={44} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="studio_bright" lightX={1060} lightY={200} idSuffix="s22" />
        </MultiPlaneCamera>
      );

    case 23:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-55, 55])} cameraZoom={interpolate(e, [0, 1], [1.02, 1.12])}>
          <DepthPlane depth={0.85}><TVStudioSet variant="news_montage" /></DepthPlane>
          <CinemaLighting mood="overcast_cold" lightX={960} lightY={250} idSuffix="s23" />
        </MultiPlaneCamera>
      );

    case 24:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-65, 65])}>
          <DepthPlane depth={0.8}><CityStreet mood="boutique" /></DepthPlane>
          <CinemaLighting mood="overcast_cold" lightX={960} lightY={320} idSuffix="s24" />
        </MultiPlaneCamera>
      );

    case 25:
      return (
        <MultiPlaneCamera cameraY={interpolate(e, [0, 1], [-22, 18])} cameraZoom={1.05}>
          <DepthPlane depth={0.75}><ValetCurb /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="valet" x={760} y={vlFloor} pose="stand_idle" expression="neutral" />
              <Character2D id="sportsDriver" x={1060} y={vlFloor} flipX pose="hold_prop" heldProp="keys" expression="smirk" />
              <FloatingBalance x={1060} y={vlFloor - 405} amount="$62.10" tone="low" blink={Math.sin(t * 10) > -0.2 ? 1 : 0.6} fontSize={38} />
            </svg>
          </DepthPlane>
          <Weather2D mode="bokeh" intensity={0.7} />
          <CinemaLighting mood="valet_night" lightX={880} lightY={260} idSuffix="s25" />
        </MultiPlaneCamera>
      );

    // ================= ACT 4: THE UNSEEN COST (60.65 - 75.46s) =================
    case 26:
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-30, 30])}>
          <DepthPlane depth={0.7}><CityStreet mood="overcast" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="extra1" x={460 - e * 120} y={stFloor} flipX pose="walk" walkPhase={t * 6.5} expression="deadpan" lookY={0.5} />
              <Character2D id="you" x={960} y={stFloor} pose="stand_idle" expression="tired" />
              <Character2D id="extra2" x={1440 + e * 120} y={stFloor} pose="walk" walkPhase={t * 6.8} expression="deadpan" lookY={0.5} />
            </svg>
          </DepthPlane>
          <Weather2D mode="rain" intensity={0.95} />
          <CinemaLighting mood="overcast_cold" lightX={960} lightY={240} idSuffix="s26" />
        </MultiPlaneCamera>
      );

    case 27:
    case 28:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.0, 1.12])}>
          <DepthPlane depth={1.0}>
            <HandInsert2D variant="stained_napkin_pen" localProgress={p} />
          </DepthPlane>
          <Weather2D mode="dust" intensity={0.35} />
          <CinemaLighting mood="kitchen_dark_pendant" lightX={960} lightY={320} idSuffix={`s${shot.id}`} />
        </MultiPlaneCamera>
      );

    case 29:
    case 30: {
      const drawProg = shot.id === 29 ? p : 1;
      const dashLen = 820;
      return (
        <MultiPlaneCamera cameraX={interpolate(e, [0, 1], [-18, 18])}>
          <DepthPlane depth={0.7} blurPx={3}><KitchenSet mood="dark_night" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              {/* Sleek flat-white minimal line graph: Easterlin Paradox (1974) */}
              <g transform="translate(520, 230)">
                <text x={0} y={-24} fill="#E7ECF5" fontSize={28} fontWeight={700} fontFamily="Inter, sans-serif">Easterlin Paradox (1974)</text>
                <line x1={0} y1={420} x2={880} y2={420} stroke="#CBD5E1" strokeWidth={3.5} />
                <line x1={0} y1={0} x2={0} y2={420} stroke="#CBD5E1" strokeWidth={3.5} />
                <text x={880} y={458} textAnchor="end" fill="#CBD5E1" fontSize={22} fontFamily="Inter, sans-serif">Income →</text>
                <text x={-18} y={14} textAnchor="end" fill="#CBD5E1" fontSize={22} fontFamily="Inter, sans-serif">Happiness</text>
                <path
                  d="M 10 390 Q 160 165 340 155 L 860 152"
                  fill="none"
                  stroke="#F7DE9C"
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeDasharray={dashLen}
                  strokeDashoffset={dashLen * (1 - drawProg)}
                />
              </g>
            </svg>
          </DepthPlane>
          <Weather2D mode="rain" intensity={0.6} />
          <CinemaLighting mood="kitchen_dark_pendant" lightX={960} lightY={240} idSuffix={`s${shot.id}`} />
        </MultiPlaneCamera>
      );
    }

    case 31:
      return (
        <MultiPlaneCamera cameraZoom={1.2} cameraY={-25}>
          <DepthPlane depth={0.7} blurPx={5}><KitchenSet mood="dark_night" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="extra1" x={580} y={ktSeat + 60} pose="sit_chair" blurPx={7} opacity={0.55} />
              <Character2D id="extra2" x={960} y={ktSeat + 60} pose="sit_chair" blurPx={7} opacity={0.55} />
              <Character2D id="extra3" x={1340} y={ktSeat + 60} pose="sit_chair" blurPx={7} opacity={0.55} />
              {/* Cold white decimal digits razor-sharp */}
              <FloatingBalance x={580} y={320} amount="$88,400.00" tone="neutral" fontSize={38} />
              <FloatingBalance x={960} y={285} amount="$6.12" tone="low" fontSize={44} />
              <FloatingBalance x={1340} y={335} amount="$412,000.00" tone="neutral" fontSize={38} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="kitchen_dark_pendant" lightX={960} lightY={260} idSuffix="s31" />
        </MultiPlaneCamera>
      );

    // ================= ACT 5: THE FRACTURE (75.46 - 90.13s) =================
    case 32:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.0, 1.09])}>
          <DepthPlane depth={0.7}><DinerBooth showCandle showTwoBaskets /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={660} y={dnSeat} pose="sit_chair" behindTable expression="tired" lookX={0.6} />
              <Character2D id="maya" x={1260} y={dnSeat} flipX pose="sit_chair" behindTable expression="smile" lookX={-0.6} />
            </svg>
          </DepthPlane>
          <Weather2D mode="rain" intensity={0.85} />
          <CinemaLighting mood="diner_warm_night" lightX={960} lightY={220} idSuffix="s32" />
        </MultiPlaneCamera>
      );

    case 33:
      return (
        <MultiPlaneCamera cameraY={interpolate(e, [0, 1], [15, -42])} cameraZoom={1.24}>
          <DepthPlane depth={0.7}><DinerBooth showCandle /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="maya" x={1060} y={dnSeat} flipX pose="sit_chair" behindTable expression="smile" lookX={-0.5} />
              <FloatingBalance x={1060} y={dnSeat - 385} amount="$6.12" tone="low" fontSize={44} />
            </svg>
          </DepthPlane>
          <Weather2D mode="rain" intensity={0.75} />
          <CinemaLighting mood="diner_warm_night" lightX={1060} lightY={220} idSuffix="s33" />
        </MultiPlaneCamera>
      );

    case 34:
      return (
        <MultiPlaneCamera cameraZoom={1.32} cameraX={-60}>
          <DepthPlane depth={0.7} blurPx={2.5}><DinerBooth /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={880} y={dnSeat} pose="sit_chair" behindTable expression="frown" mouthShape={talk('you')} lookX={0.5} lookY={-0.9} />
            </svg>
          </DepthPlane>
          <SpeechOverlay text="Keep your money." x={1040} y={325} tailSide="left" startSec={84.34} endSec={85.65} />
          <Weather2D mode="rain" intensity={0.75} />
          <CinemaLighting mood="diner_warm_night" lightX={760} lightY={250} idSuffix="s34" />
        </MultiPlaneCamera>
      );

    case 35:
      return (
        <MultiPlaneCamera cameraZoom={1.36} cameraX={70}>
          <DepthPlane depth={0.7} blurPx={2.5}><DinerBooth /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="maya" x={1020} y={dnSeat} flipX pose="sit_chair" behindTable expression="sad" lookX={-0.6} />
            </svg>
          </DepthPlane>
          <Weather2D mode="rain" intensity={0.75} />
          <CinemaLighting mood="diner_warm_night" lightX={1060} lightY={240} idSuffix="s35" />
        </MultiPlaneCamera>
      );

    case 36:
      return <HandInsert2D variant="basket_set_down" localProgress={p} />;

    case 37:
      return (
        <MultiPlaneCamera cameraZoom={1.0}>
          <DepthPlane depth={0.7}><DinerBooth /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={660} y={dnSeat} pose="sit_chair" behindTable expression="sad" lookX={0.8} />
              <Character2D id="maya" x={1280 + e * 380} y={LOCATIONS.diner.FLOOR_Y} pose="walk" walkPhase={t * 5.8} expression="sad" opacity={1 - e * 0.5} />
            </svg>
          </DepthPlane>
          <Weather2D mode="rain" intensity={1.0} />
          <CinemaLighting mood="diner_warm_night" lightX={660} lightY={240} idSuffix="s37" />
        </MultiPlaneCamera>
      );

    // ================= ACT 6: PUBLIC STAGE & CHOICE (90.13 - 102.54s) =================
    case 38:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.0, 1.12])} handheld={0.4}>
          <DepthPlane depth={0.7}><BroadcastArena variant="stage" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={960} y={arFloor} pose="stand_idle" expression="tired" headTint="#CFE4FF" />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="arena_blue" lightX={960} lightY={160} idSuffix="s38" />
        </MultiPlaneCamera>
      );

    case 39:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.02, 1.18])}>
          <DepthPlane depth={0.75}><BroadcastArena variant="exit" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="maya" x={990} y={arFloor} pose="stand_idle" heldProp="card" expression="shock" headTint="#CFE4FF" />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="arena_blue" lightX={990} lightY={210} idSuffix="s39" />
        </MultiPlaneCamera>
      );

    case 40:
      return (
        <MultiPlaneCamera cameraZoom={1.12}>
          <DepthPlane depth={0.7}><BroadcastArena variant="stage" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="host" x={760} y={arFloor} pose="hold_prop" heldProp="mic" expression="smile" headTint="#CFE4FF" />
              <Character2D id="maya" x={1280} y={arFloor} flipX pose="stand_idle" heldProp="card" expression="shock" scale={0.85} blurPx={1.5} headTint="#CFE4FF" />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="arena_blue" lightX={820} lightY={180} idSuffix="s40" />
        </MultiPlaneCamera>
      );

    case 41:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.15, 1.32])} handheld={0.45}>
          <DepthPlane depth={0.7} blurPx={2}><BroadcastArena variant="stage" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="host" x={900} y={arFloor} pose="point" heldProp="mic" expression="smirk" mouthShape={talk('host')} headTint="#CFE4FF" />
            </svg>
          </DepthPlane>
          <SpeechOverlay text="Prove it's real. Read hers." x={1150} y={295} tailSide="left" startSec={97.25} endSec={99.30} />
          <CinemaLighting mood="arena_blue" lightX={900} lightY={180} idSuffix="s41" />
        </MultiPlaneCamera>
      );

    case 42:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.0, 1.18])}>
          <DepthPlane depth={0.9}><BroadcastArena variant="tally_macro" /></DepthPlane>
          <CinemaLighting mood="crimson_tally" lightX={960} lightY={220} idSuffix="s42" />
        </MultiPlaneCamera>
      );

    case 43:
      return <HandInsert2D variant="mic_unplug" localProgress={p} />;

    // ================= ACT 7: QUIET AFTERMATH (102.54 - 116.40s) =================
    case 44:
      return (
        <MultiPlaneCamera cameraZoom={1.06}>
          <DepthPlane depth={0.75}><KitchenSet mood="trash_bin" /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              {/* Crumpled stained napkin dropping cleanly into bin */}
              <g transform={`translate(960, ${interpolate(p, [0, 0.72], [170, 560], { extrapolateRight: 'clamp' })}) rotate(${p * 110})`} opacity={p < 0.76 ? 1 : 0}>
                <polygon points="-45,-30 35,-42 52,18 -18,44 -56,12" fill="#E6DFCF" stroke="#1A1C22" strokeWidth={4} />
              </g>
            </svg>
          </DepthPlane>
          <CinemaLighting mood="kitchen_dark_pendant" lightX={960} lightY={320} idSuffix="s44" />
        </MultiPlaneCamera>
      );

    case 45:
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.0, 1.09])}>
          <DepthPlane depth={0.7}><DinerBooth showTwoBaskets showCleanNapkin /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              <Character2D id="you" x={660} y={dnSeat} pose="sit_chair" behindTable expression="half_smile" lookX={0.7} />
              <Character2D id="maya" x={1260} y={dnSeat} flipX pose="sit_chair" behindTable expression="half_smile" lookX={-0.7} />
            </svg>
          </DepthPlane>
          <Weather2D mode="steam" steamX={960} steamY={605} />
          <CinemaLighting mood="diner_warm_night" lightX={960} lightY={220} idSuffix="s45" />
        </MultiPlaneCamera>
      );

    case 46:
      return (
        <MultiPlaneCamera cameraZoom={1.34} cameraX={60}>
          <DepthPlane depth={0.7} blurPx={2.5}><DinerBooth /></DepthPlane>
          <DepthPlane depth={1.0}>
            <svg viewBox="0 0 1920 1080" style={{ width: '100%', height: '100%' }}>
              {/* Framing stays strictly level — air above head not framed/shown */}
              <Character2D id="maya" x={1020} y={dnSeat + 65} flipX pose="sit_chair" behindTable expression="smile" lookX={-0.7} />
            </svg>
          </DepthPlane>
          <CinemaLighting mood="diner_warm_night" lightX={1020} lightY={250} idSuffix="s46" />
        </MultiPlaneCamera>
      );

    case 47:
      return <HandInsert2D variant="clean_napkin_fries" localProgress={p} />;

    case 48:
    default: {
      const fadeOut = interpolate(t, [114.9, 116.35], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
      return (
        <MultiPlaneCamera cameraZoom={interpolate(e, [0, 1], [1.06, 0.96])}>
          <DepthPlane depth={0.8}><DinerBooth view="outside" /></DepthPlane>
          <Weather2D mode="bokeh" intensity={0.5} />
          <CinemaLighting mood="diner_warm_night" lightX={960} lightY={320} idSuffix="s48" />
          <AbsoluteFill style={{ backgroundColor: '#04060A', opacity: fadeOut }} />
        </MultiPlaneCamera>
      );
    }
  }
};
