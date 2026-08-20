import React, { useState, useRef, useCallback } from 'react';
import { Upload, Cpu, CheckCircle, AlertCircle, ZapIcon, RefreshCw, Camera, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import AppLayout from '@/components/layouts/AppLayout';
import { detectAndClassifyFoods, buildNutritionResults, sumNutrition } from '@/lib/foodDetection';
import type { DetectedFood, NutritionResult } from '@/types/types';
import { useNavigate } from 'react-router-dom';

type Stage = 'idle' | 'uploading' | 'detecting' | 'classifying' | 'estimating' | 'done' | 'error';

const STAGE_LABELS: Record<Stage, string> = {
  idle: 'Ready',
  uploading: 'Loading image...',
  detecting: 'Gemini Vision: Analyzing food image...',
  classifying: 'AI: Classifying detected foods...',
  estimating: 'Estimating portion sizes...',
  done: 'Analysis Complete',
  error: 'Detection Failed',
};

const STAGE_PROGRESS: Record<Stage, number> = {
  idle: 0, uploading: 15, detecting: 40, classifying: 70, estimating: 88, done: 100, error: 0,
};

const COLORS = ['#1B4332', '#E85D04', '#1d4ed8', '#7c3aed', '#0f766e'];

export default function UploadPage() {
  const [stage, setStage] = useState<Stage>('idle');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [scanning, setScanning] = useState(false);
  const [detectedFoods, setDetectedFoods] = useState<DetectedFood[]>([]);
  const [nutritionResults, setNutritionResults] = useState<NutritionResult[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const processFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) return;

    const url = URL.createObjectURL(file);
    setImageUrl(url);
    setDetectedFoods([]);
    setNutritionResults([]);

    try {
      setErrorMsg(null);
      setStage('uploading');
      await new Promise(r => setTimeout(r, 300));

      setStage('detecting');
      setScanning(true);

      // Real Gemini Vision detection — sends image to AI
      const foods = await detectAndClassifyFoods(file);
      setScanning(false);
      setStage('classifying');
      await new Promise(r => setTimeout(r, 400));

      setStage('estimating');
      await new Promise(r => setTimeout(r, 300));

      const results = buildNutritionResults(foods);
      setDetectedFoods(foods);
      setNutritionResults(results);
      setStage('done');
    } catch (err) {
      setScanning(false);
      setStage('error');
      const msg = err instanceof Error ? err.message : 'Food detection failed. Please try again.';
      setErrorMsg(msg);
      console.error('Food detection error:', err);
    }
  }, []);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const totals = sumNutrition(nutritionResults);

  const reset = () => {
    setStage('idle');
    setImageUrl(null);
    setDetectedFoods([]);
    setNutritionResults([]);
    setErrorMsg(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <AppLayout>
      <div className="px-4 md:px-8 py-8 max-w-5xl mx-auto space-y-6">

        {/* Header */}
        <div className="border-b border-border pb-4">
          <div className="flex items-center gap-2 mb-1">
            <Camera className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-semibold text-foreground">Food Image Analysis</h1>

          </div>
          <p className="text-muted-foreground text-sm">Upload a meal photo. Gemini Vision AI identifies each food item in the image and looks up accurate nutritional values from the database.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left: Upload + Image Preview */}
          <div className="space-y-4">
            {/* Drop Zone */}
            <div
              className={cn(
                'border-2 border-dashed transition-colors cursor-pointer flex flex-col items-center justify-center gap-3 min-h-48 p-6',
                dragOver ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 bg-card'
              )}
              onDragOver={e => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
            >
              <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
              <div className="w-12 h-12 bg-secondary flex items-center justify-center">
                <Upload className="w-6 h-6 text-secondary-foreground" />
              </div>
              <div className="text-center">
                <p className="font-medium text-foreground text-sm">Drop food image here</p>
                <p className="text-muted-foreground text-xs mt-1">or click to browse · JPG, PNG, WEBP</p>
              </div>
            </div>

            {/* Image with YOLO overlay */}
            {imageUrl && (
              <div className="border border-border bg-card relative overflow-hidden">
                <div className="relative">
                  <img src={imageUrl} alt="Uploaded food" className="w-full object-cover max-h-72" />

                  {/* Scan line animation */}
                  {scanning && (
                    <div className="absolute inset-0 pointer-events-none">
                      <div
                        className="absolute left-0 right-0 h-0.5 bg-primary animate-scan"
                        style={{ top: 0, zIndex: 10, boxShadow: '0 0 8px 2px hsl(150 47% 17% / 0.6)' }}
                      />
                      <div className="absolute inset-0 bg-primary/5" />
                    </div>
                  )}

                  {/* Bounding Boxes */}
                  {stage === 'done' && detectedFoods.map((food, i) => (
                    <div
                      key={food.name}
                      className="absolute"
                      style={{
                        left: `${food.boundingBox.x}%`,
                        top: `${food.boundingBox.y}%`,
                        width: `${food.boundingBox.w}%`,
                        height: `${food.boundingBox.h}%`,
                        border: `2px solid ${COLORS[i % COLORS.length]}`,
                        boxSizing: 'border-box',
                      }}
                    >
                      <span
                        className="absolute top-0 left-0 text-white font-mono text-xs px-1 py-0.5 leading-tight"
                        style={{ background: COLORS[i % COLORS.length], fontSize: '10px' }}
                      >
                        {food.name} {Math.round(food.confidence * 100)}%
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between px-3 py-2 bg-muted border-t border-border">
                  <span className="font-mono text-xs text-muted-foreground">
                    {stage === 'done' ? `${detectedFoods.length} objects detected` : STAGE_LABELS[stage]}
                  </span>
                  <Button variant="ghost" onClick={reset} className="text-xs h-7 px-2 text-muted-foreground hover:text-foreground">
                    <RefreshCw className="w-3 h-3 mr-1" /> Reset
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Processing Pipeline + Results */}
          <div className="space-y-4">
            {/* Processing stages */}
            <div className="border border-border bg-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Cpu className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Processing Pipeline</span>
              </div>
              <div className="space-y-2 mb-4">
                {(['uploading', 'detecting', 'classifying', 'estimating'] as Stage[]).map(s => {
                  const stageOrder = ['uploading', 'detecting', 'classifying', 'estimating', 'done'];
                  const currentIdx = stageOrder.indexOf(stage);
                  const thisIdx = stageOrder.indexOf(s);
                  const isDone = currentIdx > thisIdx || stage === 'done';
                  const isActive = stage === s;
                  return (
                    <div key={s} className="flex items-center gap-2">
                      {isDone
                        ? <CheckCircle className="w-3.5 h-3.5 text-success shrink-0" />
                        : isActive
                          ? <div className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin shrink-0" />
                          : <div className="w-3.5 h-3.5 border border-border shrink-0" />
                      }
                      <span className={cn('text-xs font-mono', isActive ? 'text-primary font-medium' : isDone ? 'text-foreground' : 'text-muted-foreground')}>
                        {STAGE_LABELS[s]}
                      </span>
                    </div>
                  );
                })}
              </div>
              <Progress value={STAGE_PROGRESS[stage]} className="h-1.5" />
              <p className={cn('text-xs font-mono mt-2', stage === 'error' ? 'text-destructive' : 'text-muted-foreground')}>
                {STAGE_LABELS[stage]}
              </p>
              {/* Error message */}
              {stage === 'error' && errorMsg && (
                <div className="mt-3 border border-destructive/40 bg-destructive/5 p-3 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-destructive mb-1">Detection Failed</p>
                    <p className="text-xs text-destructive/80">{errorMsg}</p>
                    <button onClick={reset} className="text-xs text-destructive underline mt-1">Try again</button>
                  </div>
                </div>
              )}
            </div>

            {/* No food found */}
            {stage === 'done' && detectedFoods.length === 0 && (
              <div className="border border-warning/40 bg-warning/5 p-4 flex items-start gap-3 animate-fade-up">
                <AlertCircle className="w-4 h-4 text-warning mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">No recognizable food detected</p>
                  <p className="text-xs text-muted-foreground">Gemini Vision couldn't identify any food from the supported list in this image. Try a clearer photo of Indian food items.</p>
                  <button onClick={reset} className="text-xs text-primary underline mt-2">Upload another image</button>
                </div>
              </div>
            )}

            {/* Detection results */}
            {stage === 'done' && detectedFoods.length > 0 && (
              <div className="border border-border bg-card divide-y divide-border animate-fade-up">
                <div className="px-4 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span className="text-sm font-medium text-foreground">Detected Foods</span>
                  </div>
                  <Badge className="font-mono text-xs bg-success/10 text-success border-success/30">{detectedFoods.length} items</Badge>
                </div>
                {detectedFoods.map((food, i) => (
                  <div key={food.name} className="px-4 py-3 flex items-center gap-3">
                    <div
                      className="w-3 h-3 shrink-0"
                      style={{ background: COLORS[i % COLORS.length] }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{food.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">{food.portionSize}</p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="w-16 bg-muted h-1.5">
                        <div className="bg-primary h-full" style={{ width: `${food.confidence * 100}%` }} />
                      </div>
                      <span className="font-mono text-xs text-muted-foreground w-8 text-right">
                        {Math.round(food.confidence * 100)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quick totals */}
            {stage === 'done' && nutritionResults.length > 0 && (
              <div className="border border-border bg-card p-4 animate-fade-up">
                <div className="flex items-center gap-2 mb-3">
                  <ZapIcon className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Meal Totals</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Calories', value: `${totals.calories.toFixed(0)} kcal` },
                    { label: 'Protein', value: `${totals.protein.toFixed(1)}g` },
                    { label: 'Carbs', value: `${totals.carbs.toFixed(1)}g` },
                  ].map(m => (
                    <div key={m.label} className="bg-secondary p-2 text-center">
                      <p className="font-mono font-bold text-primary text-sm animate-count-up">{m.value}</p>
                      <p className="text-xs text-muted-foreground">{m.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action */}
            {stage === 'done' && (
              <Button
                onClick={() => navigate('/analysis', { state: { nutritionResults, detectedFoods } })}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none"
              >
                View Full Nutrition Analysis
                <ZapIcon className="w-4 h-4 ml-2" />
              </Button>
            )}

            {stage === 'idle' && (
              <div className="border border-border bg-card p-4 flex items-start gap-3">
                <Eye className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Powered by Gemini Vision AI</p>
                  <ol className="text-xs text-muted-foreground space-y-1 list-decimal list-inside">
                    <li>Upload a clear photo of your hostel meal</li>
                    <li>Gemini Vision analyzes the actual image pixels</li>
                    <li>AI identifies each food item visible in the photo</li>
                    <li>Portion sizes are estimated from visual context</li>
                    <li>Exact nutritional values fetched from the database</li>
                  </ol>
                  <p className="text-xs text-muted-foreground mt-2">
                    <span className="font-medium text-foreground">Tip:</span> Works best with clear, well-lit photos of Indian foods like idli, dosa, rice, dal, egg curry, etc.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
