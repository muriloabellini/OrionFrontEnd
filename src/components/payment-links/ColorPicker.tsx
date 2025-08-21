
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Paintbrush } from "lucide-react";

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
}

export const ColorPicker = ({ color, onChange }: ColorPickerProps) => {
  const [selectedColor, setSelectedColor] = useState(color);
  const [rgbValues, setRgbValues] = useState(() => {
    const hex = color.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return { r, g, b };
  });

  const hexToRgb = (hex: string) => {
    const cleanHex = hex.replace('#', '');
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return { r, g, b };
  };

  const rgbToHex = (r: number, g: number, b: number) => {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  };

  const handleColorChange = (newColor: string) => {
    setSelectedColor(newColor);
    setRgbValues(hexToRgb(newColor));
    onChange(newColor);
  };

  const handleRgbChange = (component: 'r' | 'g' | 'b', value: number) => {
    const newRgbValues = { ...rgbValues, [component]: Math.max(0, Math.min(255, value)) };
    setRgbValues(newRgbValues);
    const newHex = rgbToHex(newRgbValues.r, newRgbValues.g, newRgbValues.b);
    setSelectedColor(newHex);
    onChange(newHex);
  };

  const presetColors = [
    "#9025EF", "#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4", "#FFEAA7",
    "#DDA0DD", "#98D8C8", "#F7DC6F", "#BB8FCE", "#85C1E9", "#F8C471"
  ];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className="w-full justify-start text-left font-normal"
        >
          <div className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded border border-gray-300"
              style={{ backgroundColor: selectedColor }}
            />
            <span className="font-mono text-sm">{selectedColor}</span>
          </div>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-3" side="right">
        <div className="space-y-3">
          {/* Color Spectrum */}
          <div className="relative">
            <div 
              className="w-full h-32 rounded-lg cursor-crosshair"
              style={{
                background: `linear-gradient(to right, 
                  hsl(0, 100%, 50%), 
                  hsl(60, 100%, 50%), 
                  hsl(120, 100%, 50%), 
                  hsl(180, 100%, 50%), 
                  hsl(240, 100%, 50%), 
                  hsl(300, 100%, 50%), 
                  hsl(360, 100%, 50%))`
              }}
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const hue = (x / rect.width) * 360;
                const hsl = `hsl(${hue}, 100%, 50%)`;
                
                // Convert HSL to hex (simplified)
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                if (ctx) {
                  ctx.fillStyle = hsl;
                  const hex = ctx.fillStyle;
                  handleColorChange(hex);
                }
              }}
            />
          </div>

          {/* RGB Inputs */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs text-gray-500 block mb-1">R</label>
              <Input
                type="number"
                min="0"
                max="255"
                value={rgbValues.r}
                onChange={(e) => handleRgbChange('r', parseInt(e.target.value) || 0)}
                className="h-8 text-xs"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">G</label>
              <Input
                type="number"
                min="0"
                max="255"
                value={rgbValues.g}
                onChange={(e) => handleRgbChange('g', parseInt(e.target.value) || 0)}
                className="h-8 text-xs"
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1">B</label>
              <Input
                type="number"
                min="0"
                max="255"
                value={rgbValues.b}
                onChange={(e) => handleRgbChange('b', parseInt(e.target.value) || 0)}
                className="h-8 text-xs"
              />
            </div>
          </div>

          {/* Hex Input */}
          <div>
            <label className="text-xs text-gray-500 block mb-1">Hex</label>
            <Input
              value={selectedColor}
              onChange={(e) => {
                const value = e.target.value;
                if (/^#[0-9A-Fa-f]{6}$/.test(value)) {
                  handleColorChange(value);
                }
              }}
              className="h-8 text-xs font-mono"
              placeholder="#000000"
            />
          </div>

          {/* Preset Colors */}
          <div>
            <label className="text-xs text-gray-500 block mb-2">Cores Predefinidas</label>
            <div className="grid grid-cols-6 gap-1">
              {presetColors.map((presetColor) => (
                <button
                  key={presetColor}
                  className="w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform"
                  style={{ backgroundColor: presetColor }}
                  onClick={() => handleColorChange(presetColor)}
                />
              ))}
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};
