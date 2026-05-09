// src/ui/components/ArgandPlane.tsx
import { View } from 'react-native';
import Svg, { Line, Circle, Text as SvgText, G } from 'react-native-svg';

const ArgandPlane = ({ z }: { z: { re: number; im: number } }) => {
  const scale = 40; // píxeles por unidad
  const originX = 150;
  const originY = 200;

  const x = originX + z.re * scale;
  const y = originY - z.im * scale; // RN invierte Y

  return (
    <View style={{ alignItems: 'center', marginVertical: 16 }}>
      <Svg width="300" height="400">
        {/* Ejes */}
        <Line x1="0" y1={originY} x2="300" y2={originY} stroke="#aaa" strokeWidth="1" />
        <Line x1={originX} y1="0" x2={originX} y2="400" stroke="#aaa" strokeWidth="1" />
        
        {/* Etiqueta 0 */}
        <SvgText x={originX - 8} y={originY + 12} fontSize="12" fill="#666">0</SvgText>
        
        {/* Vector */}
        <Line x1={originX} y1={originY} x2={x} y2={y} stroke="#007AFF" strokeWidth="2" />
        <Circle cx={x} cy={y} r="5" fill="#007AFF" />
        
        {/* Coordenadas */}
        <SvgText x={x + 8} y={y - 8} fontSize="14" fill="#333">{z.re} + {z.im}i</SvgText>
      </Svg>
    </View>
  );
}

export default ArgandPlane;