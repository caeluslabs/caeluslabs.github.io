const terrain = document.querySelector('.land')
const marker = terrain.querySelector('.marker')
const summit = elevations.indexOf(Math.max(...elevations))
const units = new Intl.NumberFormat('en', { style: 'unit', unit: 'meter' })
function mark(index) {
  marker.style.left = index / (elevations.length - 1) * 100 + '%'
  marker.style.top = (1 - elevations[index] / 4800) * 100 + '%'
  marker.firstChild.textContent = units.format(elevations[index])
  marker.hidden = false
}
mark(summit)
terrain.addEventListener('pointermove', event => {
  if (event.pointerType === 'touch') return
  const bounds = terrain.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  if (event.clientX < innerWidth * .56 || event.clientX > innerWidth - 42) mark(summit)
  else mark(Math.round(x * (elevations.length - 1)))
})
terrain.addEventListener('pointerleave', () => mark(summit))

const copy = document.querySelector('.install button')
const statusText = document.querySelector('output')
let timeout
if (navigator.clipboard) copy.hidden = false
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.querySelector('code').textContent)
    statusText.textContent = 'Copied'
  } catch {
    statusText.textContent = 'Select the command to copy it manually'
  }
  clearTimeout(timeout)
  timeout = setTimeout(() => statusText.textContent = '', 2600)
})

function demo() {
  const plot = document.getElementById('chart')
  const controls = document.querySelector('figcaption div')
  const buttons = controls.querySelectorAll('button')
  const labels = Array.from({length: 21}, (_,km) => km + ' km')
  const data = labels.map((_,km) => elevations[km * 20])
  const config = kind => ({
    type: kind === 'Bar' ? 'bar' : 'line',
    labels, data, palette: ['#164bff'],
    ...(kind === 'Bar' ? {style: {borderRadius: 3}} : {
      smooth: true, style: {strokeWidth: 2.5},
      area: kind === 'Area' && {style: {fill:'#dce7ff'}}
    }),
    animation: false,
    responsive: true,
    aria: {description:'Simulated elevation in metres over a 20 km route', keyboard:true},
    axes: { x: {grid:false}, y: {min:0, grid:{style:{stroke:'#e8edf8'}}} },
    tooltip: {trigger:'axis', formatter: ([item]) => labels[item.dataIndex] + ' · ' + units.format(item.value)}
  })
  const chart = new Ordinate(plot, config('Area'))
  plot.querySelector('p')?.remove()
  document.querySelector('figure small').hidden = false
  controls.hidden = false
  for (const button of buttons) {
    button.addEventListener('click', () => {
      chart.replace(config(button.textContent))
      buttons.forEach(b => b.setAttribute('aria-pressed', b === button))
    })
  }
}

const library = document.createElement('script')
library.src = 'assets/ordinate.js'
library.onload = demo
document.head.append(library)
