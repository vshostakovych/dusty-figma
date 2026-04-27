const circle = figma.createEllipse();

circle.name = "Green Circle";
circle.resize(100, 100);
circle.x = 0;
circle.y = 0;
circle.fills = [
  {
    type: "SOLID",
    color: { r: 0, g: 0.8, b: 0 },
  },
];

figma.currentPage.appendChild(circle);
figma.viewport.scrollAndZoomIntoView([circle]);

figma.closePlugin("Green circle created.");
